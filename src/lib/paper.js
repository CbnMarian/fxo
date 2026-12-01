// Motorul de paper trading (bani VIRTUALI) — rulează în browserul tău,
// starea se ține în localStorage. Nimic nu pleacă pe niciun server.
//
// Rolul lui nu e să te îmbogățească, ci să te ANTRENEZE invers față de jocul
// la noroc: fiecare poziție CERE un stop-loss, iar mărimea poziției se
// calculează automat din riscul pe care ți-l asumi (procent din cont), nu din
// „cât de sigur mă simt". Așa înveți regula numărul 1: pierzi puțin când
// greșești, ca să poți câștiga pe termen lung.

const KEY = "fxo_paper_v1";
const START_BALANCE = 10000; // USD virtuali de pornire
export const MAX_RISK_PCT = 2; // peste atât = joci la noroc. Blocat intenționat.

function emptyState() {
  return {
    balance: START_BALANCE,
    startBalance: START_BALANCE,
    open: [], // poziții deschise
    journal: [], // trade-uri închise (istoricul din care înveți)
    seq: 1,
  };
}

export function loadState() {
  if (typeof window === "undefined") return emptyState();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return emptyState();
    const s = JSON.parse(raw);
    return { ...emptyState(), ...s };
  } catch {
    return emptyState();
  }
}

export function saveState(state) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(state));
}

export function resetState() {
  const s = emptyState();
  saveState(s);
  return s;
}

// Calculează mărimea poziției (unități din valuta de bază) pornind de la risc.
//   riskAmount = balance * riskPct/100
//   riskPerUnit = |entry - stopLoss|   (cât pierzi pe o unitate dacă atinge SL)
//   units = riskAmount / riskPerUnit
// Așa, oricât de departe e stop-loss-ul, pierderea maximă rămâne fixă: exact
// procentul ales din cont. Asta e esența managementului de risc.
export function positionSize({ balance, entry, stopLoss, riskPct }) {
  const riskPerUnit = Math.abs(entry - stopLoss);
  if (!riskPerUnit) return { units: 0, riskAmount: 0, riskPerUnit: 0 };
  const riskAmount = balance * (riskPct / 100);
  return { units: riskAmount / riskPerUnit, riskAmount, riskPerUnit };
}

// Deschide o poziție. Întoarce { ok, error?, state }.
// Reguli de disciplină aplicate aici (nu se pot ocoli din UI):
//   1. stop-loss OBLIGATORIU.
//   2. stop-loss pe partea corectă (sub preț la BUY, peste preț la SELL).
//   3. riscul nu poate depăși MAX_RISK_PCT.
export function openPosition(state, { pair, direction, entry, stopLoss, takeProfit, riskPct, note }) {
  entry = Number(entry);
  stopLoss = Number(stopLoss);
  takeProfit = takeProfit === "" || takeProfit == null ? null : Number(takeProfit);
  riskPct = Number(riskPct);
  direction = direction === "short" ? "short" : "long";

  if (!entry || entry <= 0) return { ok: false, error: "Preț de intrare invalid." };
  if (!stopLoss || stopLoss <= 0) return { ok: false, error: "Stop-loss OBLIGATORIU. Fără el nu intri." };
  if (!riskPct || riskPct <= 0) return { ok: false, error: "Alege un risc (% din cont)." };
  if (riskPct > MAX_RISK_PCT) return { ok: false, error: `Risc prea mare. Maxim ${MAX_RISK_PCT}% pe trade. Asta te apără de tine însuți.` };

  if (direction === "long" && stopLoss >= entry)
    return { ok: false, error: "La BUY, stop-loss trebuie SUB prețul de intrare." };
  if (direction === "short" && stopLoss <= entry)
    return { ok: false, error: "La SELL, stop-loss trebuie PESTE prețul de intrare." };

  const { units, riskAmount, riskPerUnit } = positionSize({ balance: state.balance, entry, stopLoss, riskPct });
  if (units <= 0) return { ok: false, error: "Nu pot calcula mărimea poziției." };

  const pos = {
    id: state.seq,
    pair,
    direction,
    entry,
    stopLoss,
    takeProfit,
    riskPct,
    units,
    riskAmount,
    riskPerUnit,
    note: note || "",
    openedAt: new Date().toISOString(),
  };
  const next = { ...state, open: [...state.open, pos], seq: state.seq + 1 };
  saveState(next);
  return { ok: true, state: next };
}

// Profit/pierdere pentru o poziție la un preț de ieșire dat.
// Simplificare de MVP: presupunem că valuta de cotare ≈ valuta contului (USD).
// Pentru învățat disciplina și dimensionarea, e suficient de corect.
export function pnlAt(pos, exitPrice) {
  const dir = pos.direction === "long" ? 1 : -1;
  return (exitPrice - pos.entry) * pos.units * dir;
}

// Închide o poziție la `exitPrice` (manual, sau pentru că a atins SL/TP).
export function closePosition(state, id, exitPrice, reason = "manual") {
  exitPrice = Number(exitPrice);
  const pos = state.open.find((p) => p.id === id);
  if (!pos || !exitPrice) return { ok: false, error: "Poziție sau preț invalid.", state };

  const pnl = pnlAt(pos, exitPrice);
  const closed = {
    ...pos,
    exitPrice,
    pnl,
    reason, // "manual" | "stop-loss" | "take-profit"
    closedAt: new Date().toISOString(),
  };
  const next = {
    ...state,
    balance: state.balance + pnl,
    open: state.open.filter((p) => p.id !== id),
    journal: [closed, ...state.journal],
  };
  saveState(next);
  return { ok: true, state: next, pnl };
}

// Statistici din jurnal — oglinda ta. De aici vezi dacă ești constant sau joci.
export function stats(state) {
  const j = state.journal;
  const n = j.length;
  const wins = j.filter((t) => t.pnl > 0);
  const losses = j.filter((t) => t.pnl <= 0);
  const grossWin = wins.reduce((s, t) => s + t.pnl, 0);
  const grossLoss = Math.abs(losses.reduce((s, t) => s + t.pnl, 0));
  return {
    trades: n,
    winRate: n ? (wins.length / n) * 100 : 0,
    totalPnl: state.balance - state.startBalance,
    avgWin: wins.length ? grossWin / wins.length : 0,
    avgLoss: losses.length ? grossLoss / losses.length : 0,
    // profit factor = cât câștigi raportat la cât pierzi. > 1 = pe plus.
    profitFactor: grossLoss ? grossWin / grossLoss : grossWin > 0 ? Infinity : 0,
  };
}
