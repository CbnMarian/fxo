"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { sma } from "@/lib/indicators";
import { analyze } from "@/lib/analysis";
import {
  loadState,
  openPosition,
  closePosition,
  positionSize,
  stats,
  resetState,
  pnlAt,
  MAX_RISK_PCT,
} from "@/lib/paper";
import PriceChart from "@/components/PriceChart";

const PAIRS = [
  { id: "EURUSD", label: "EUR / USD" },
  { id: "GBPUSD", label: "GBP / USD" },
  { id: "USDJPY", label: "USD / JPY" },
  { id: "USDCHF", label: "USD / CHF" },
  { id: "AUDUSD", label: "AUD / USD" },
  { id: "EURGBP", label: "EUR / GBP" },
];

const fmt = (v, d = 4) => (v == null ? "—" : Number(v).toFixed(d));
const money = (v) => `${v >= 0 ? "+" : ""}${v.toFixed(2)} $`;

export default function Dashboard() {
  const [pair, setPair] = useState("EURUSD");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  const [state, setState] = useState(null); // paper trading
  const [form, setForm] = useState({ direction: "long", entry: "", stopLoss: "", takeProfit: "", riskPct: "1", note: "" });
  const [flash, setFlash] = useState(null);

  // încarcă starea de paper trading (doar client)
  useEffect(() => {
    setState(loadState());
  }, []);

  // încarcă datele de preț la schimbarea perechii
  useEffect(() => {
    let alive = true;
    setLoading(true);
    setErr(null);
    fetch(`/api/fx?pair=${pair}&days=180`)
      .then((r) => r.json())
      .then((d) => {
        if (!alive) return;
        if (!d.ok) throw new Error(d.error || "Eroare la date.");
        setData(d);
        // pre-completează prețul de intrare cu ultimul preț
        const lastClose = d.series[d.series.length - 1]?.close;
        setForm((f) => ({ ...f, entry: lastClose ? String(lastClose) : "" }));
      })
      .catch((e) => alive && setErr(String(e.message)))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [pair]);

  const closes = useMemo(() => (data?.series || []).map((p) => p.close), [data]);
  const sma20 = useMemo(() => sma(closes, 20), [closes]);
  const sma50 = useMemo(() => sma(closes, 50), [closes]);
  const report = useMemo(() => (data?.series ? analyze(data.series) : null), [data]);

  const lastPrice = closes[closes.length - 1];
  const decimals = pair.includes("JPY") ? 3 : 5;

  // preview mărime poziție pe măsură ce completezi formularul
  const preview = useMemo(() => {
    if (!state) return null;
    const entry = Number(form.entry);
    const sl = Number(form.stopLoss);
    const risk = Number(form.riskPct);
    if (!entry || !sl || !risk) return null;
    return positionSize({ balance: state.balance, entry, stopLoss: sl, riskPct: risk });
  }, [form, state]);

  function submit(e) {
    e.preventDefault();
    const res = openPosition(state, { ...form, pair });
    if (!res.ok) {
      setFlash({ type: "err", msg: res.error });
      return;
    }
    setState(res.state);
    setFlash({ type: "ok", msg: "Poziție deschisă. Stop-loss notat. Respectă-l." });
    setForm((f) => ({ ...f, stopLoss: "", takeProfit: "", note: "" }));
  }

  function close(id) {
    const exit = lastPrice;
    const res = closePosition(state, id, exit, "manual");
    if (res.ok) {
      setState(res.state);
      setFlash({ type: res.pnl >= 0 ? "ok" : "err", msg: `Închis la ${fmt(exit, decimals)} · ${money(res.pnl)}` });
    }
  }

  function doReset() {
    if (typeof window !== "undefined" && window.confirm("Ștergi tot istoricul și revii la 10.000 $ virtuali?")) {
      setState(resetState());
      setFlash({ type: "ok", msg: "Cont resetat." });
    }
  }

  const st = state ? stats(state) : null;

  return (
    <main className="min-h-screen max-w-6xl mx-auto px-4 py-8">
      {/* header */}
      <header className="flex items-center justify-between mb-8 border-b border-[color:var(--color-line)] pb-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">FXO</h1>
          <p className="text-xs text-[color:var(--color-muted)]">panou intern · paper trading · bani virtuali · scop educativ</p>
          <Link href="/academie" className="inline-block mt-2 text-sm text-[color:var(--color-accent)] hover:underline">
            📚 Academie · învață de la zero →
          </Link>
        </div>
        {state && (
          <div className="text-right mono">
            <div className="text-xl">{state.balance.toFixed(2)} $</div>
            <div className={`text-xs ${state.balance - state.startBalance >= 0 ? "text-[color:var(--color-up)]" : "text-[color:var(--color-down)]"}`}>
              {money(state.balance - state.startBalance)} total
            </div>
          </div>
        )}
      </header>

      {/* selector perechi */}
      <div className="flex flex-wrap gap-2 mb-6">
        {PAIRS.map((p) => (
          <button
            key={p.id}
            onClick={() => setPair(p.id)}
            className={`px-3 py-1.5 rounded-md text-sm border transition ${
              pair === p.id
                ? "border-[color:var(--color-accent)] text-[color:var(--color-accent)] bg-[color:var(--color-accent)]/10"
                : "border-[color:var(--color-line)] text-[color:var(--color-muted)] hover:text-[color:var(--color-text)]"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* coloana stânga: grafic + raport */}
        <section className="lg:col-span-2 space-y-6">
          <div className="rounded-xl border border-[color:var(--color-line)] bg-[color:var(--color-surface)] p-5">
            <div className="flex items-baseline justify-between mb-4">
              <h2 className="text-lg font-medium">{data?.label || pair}</h2>
              {report?.ready && (
                <div className="mono text-right">
                  <span className="text-xl">{fmt(report.price, decimals)}</span>
                  <span className={`ml-2 text-sm ${report.dayChange >= 0 ? "text-[color:var(--color-up)]" : "text-[color:var(--color-down)]"}`}>
                    {report.dayChange >= 0 ? "+" : ""}{report.dayChange.toFixed(2)}%
                  </span>
                </div>
              )}
            </div>
            {loading && <div className="text-sm text-[color:var(--color-muted)] py-16 text-center">Se încarcă datele…</div>}
            {err && <div className="text-sm text-[color:var(--color-down)] py-16 text-center">Eroare: {err}</div>}
            {!loading && !err && data && <PriceChart series={data.series} sma20={sma20} sma50={sma50} />}
          </div>

          {/* raport zilnic */}
          {report?.ready && (
            <div className="rounded-xl border border-[color:var(--color-line)] bg-[color:var(--color-surface)] p-5">
              <h3 className="text-sm uppercase tracking-wide text-[color:var(--color-muted)] mb-3">Raport zilnic · ce spune piața</h3>
              <ul className="space-y-2 text-sm leading-relaxed">
                {report.notes.map((n, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-[color:var(--color-accent)] mt-0.5">›</span>
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 pt-3 border-t border-[color:var(--color-line)] text-sm">
                <span className="text-[color:var(--color-warn)]">Lecția zilei: </span>
                <span className="text-[color:var(--color-muted)]">{report.lesson}</span>
              </div>
            </div>
          )}
        </section>

        {/* coloana dreapta: trade + poziții */}
        <section className="space-y-6">
          {/* formular trade */}
          <form onSubmit={submit} className="rounded-xl border border-[color:var(--color-line)] bg-[color:var(--color-surface)] p-5 space-y-3">
            <h3 className="text-sm uppercase tracking-wide text-[color:var(--color-muted)]">Deschide o poziție (demo)</h3>

            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setForm((f) => ({ ...f, direction: "long" }))}
                className={`py-2 rounded-md text-sm border ${form.direction === "long" ? "border-[color:var(--color-up)] text-[color:var(--color-up)]" : "border-[color:var(--color-line)] text-[color:var(--color-muted)]"}`}>
                BUY (long)
              </button>
              <button type="button" onClick={() => setForm((f) => ({ ...f, direction: "short" }))}
                className={`py-2 rounded-md text-sm border ${form.direction === "short" ? "border-[color:var(--color-down)] text-[color:var(--color-down)]" : "border-[color:var(--color-line)] text-[color:var(--color-muted)]"}`}>
                SELL (short)
              </button>
            </div>

            <Field label="Intrare" value={form.entry} onChange={(v) => setForm((f) => ({ ...f, entry: v }))} />
            <Field label="Stop-loss (obligatoriu)" value={form.stopLoss} onChange={(v) => setForm((f) => ({ ...f, stopLoss: v }))} />
            <Field label="Take-profit (opțional)" value={form.takeProfit} onChange={(v) => setForm((f) => ({ ...f, takeProfit: v }))} />

            <div>
              <label className="block text-xs text-[color:var(--color-muted)] mb-1">Risc pe trade: {form.riskPct}% (max {MAX_RISK_PCT}%)</label>
              <input type="range" min="0.25" max={MAX_RISK_PCT} step="0.25" value={form.riskPct}
                onChange={(e) => setForm((f) => ({ ...f, riskPct: e.target.value }))} className="w-full accent-[color:var(--color-accent)]" />
            </div>

            <textarea placeholder="De ce intri? (obligă-te să scrii)" value={form.note}
              onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
              className="w-full bg-[color:var(--color-bg)] border border-[color:var(--color-line)] rounded-md px-2 py-1.5 text-sm resize-none h-16" />

            {preview && (
              <div className="text-xs mono text-[color:var(--color-muted)] bg-[color:var(--color-bg)] rounded-md p-2 space-y-0.5">
                <div>Mărime poziție: <span className="text-[color:var(--color-text)]">{preview.units.toFixed(0)} unități</span></div>
                <div>Pierdere maximă dacă atinge SL: <span className="text-[color:var(--color-down)]">-{preview.riskAmount.toFixed(2)} $</span></div>
              </div>
            )}

            <button type="submit" className="w-full py-2 rounded-md bg-[color:var(--color-accent)] text-[color:var(--color-bg)] font-medium text-sm hover:opacity-90">
              Deschide poziție
            </button>
            {flash && (
              <div className={`text-xs ${flash.type === "ok" ? "text-[color:var(--color-up)]" : "text-[color:var(--color-down)]"}`}>{flash.msg}</div>
            )}
          </form>

          {/* poziții deschise */}
          <div className="rounded-xl border border-[color:var(--color-line)] bg-[color:var(--color-surface)] p-5">
            <h3 className="text-sm uppercase tracking-wide text-[color:var(--color-muted)] mb-3">Poziții deschise</h3>
            {state && state.open.length === 0 && <p className="text-xs text-[color:var(--color-muted)]">Nicio poziție deschisă.</p>}
            <div className="space-y-2">
              {state?.open.map((p) => {
                const live = p.pair === pair && lastPrice ? pnlAt(p, lastPrice) : null;
                return (
                  <div key={p.id} className="text-xs mono border border-[color:var(--color-line)] rounded-md p-2">
                    <div className="flex justify-between">
                      <span className={p.direction === "long" ? "text-[color:var(--color-up)]" : "text-[color:var(--color-down)]"}>
                        {p.pair} {p.direction === "long" ? "BUY" : "SELL"}
                      </span>
                      {live != null && <span className={live >= 0 ? "text-[color:var(--color-up)]" : "text-[color:var(--color-down)]"}>{money(live)}</span>}
                    </div>
                    <div className="text-[color:var(--color-muted)] mt-1">in {fmt(p.entry, decimals)} · SL {fmt(p.stopLoss, decimals)} · risc {p.riskPct}%</div>
                    <button onClick={() => close(p.id)} disabled={p.pair !== pair}
                      className="mt-2 w-full py-1 rounded border border-[color:var(--color-line)] hover:border-[color:var(--color-text)] disabled:opacity-40 disabled:cursor-not-allowed">
                      {p.pair === pair ? `Închide la ${fmt(lastPrice, decimals)}` : "Schimbă pe pereche ca să închizi"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* statistici */}
          {st && st.trades > 0 && (
            <div className="rounded-xl border border-[color:var(--color-line)] bg-[color:var(--color-surface)] p-5">
              <h3 className="text-sm uppercase tracking-wide text-[color:var(--color-muted)] mb-3">Oglinda ta ({st.trades} trade-uri)</h3>
              <div className="grid grid-cols-2 gap-3 text-sm mono">
                <Stat label="Win rate" value={`${st.winRate.toFixed(0)}%`} />
                <Stat label="Profit factor" value={st.profitFactor === Infinity ? "∞" : st.profitFactor.toFixed(2)} />
                <Stat label="Câștig mediu" value={`+${st.avgWin.toFixed(2)} $`} good />
                <Stat label="Pierdere medie" value={`-${st.avgLoss.toFixed(2)} $`} bad />
              </div>
              <button onClick={doReset} className="mt-4 text-xs text-[color:var(--color-muted)] hover:text-[color:var(--color-down)]">
                Resetează contul
              </button>
            </div>
          )}
        </section>
      </div>

      {/* jurnal */}
      {state && state.journal.length > 0 && (
        <section className="mt-6 rounded-xl border border-[color:var(--color-line)] bg-[color:var(--color-surface)] p-5">
          <h3 className="text-sm uppercase tracking-wide text-[color:var(--color-muted)] mb-3">Jurnal · istoricul din care înveți</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs mono">
              <thead className="text-[color:var(--color-muted)] text-left">
                <tr className="border-b border-[color:var(--color-line)]">
                  <th className="py-2 pr-3">Pereche</th><th className="pr-3">Direcție</th><th className="pr-3">Intrare</th>
                  <th className="pr-3">Ieșire</th><th className="pr-3">Rezultat</th><th className="pr-3">Motiv intrare</th>
                </tr>
              </thead>
              <tbody>
                {state.journal.map((t) => (
                  <tr key={t.id} className="border-b border-[color:var(--color-line)]/50">
                    <td className="py-2 pr-3">{t.pair}</td>
                    <td className="pr-3">{t.direction === "long" ? "BUY" : "SELL"}</td>
                    <td className="pr-3">{fmt(t.entry, 5)}</td>
                    <td className="pr-3">{fmt(t.exitPrice, 5)}</td>
                    <td className={`pr-3 ${t.pnl >= 0 ? "text-[color:var(--color-up)]" : "text-[color:var(--color-down)]"}`}>{money(t.pnl)}</td>
                    <td className="pr-3 text-[color:var(--color-muted)] max-w-xs truncate">{t.note || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <footer className="mt-10 text-center text-xs text-[color:var(--color-muted)] leading-relaxed">
        Instrument educativ. Bani virtuali, nimic real. Nu e sfat de investiții.<br />
        Date zilnice BCE via Frankfurter · nu tranzacționezi bani reali aici.
      </footer>
    </main>
  );
}

function Field({ label, value, onChange }) {
  return (
    <div>
      <label className="block text-xs text-[color:var(--color-muted)] mb-1">{label}</label>
      <input
        inputMode="decimal"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-[color:var(--color-bg)] border border-[color:var(--color-line)] rounded-md px-2 py-1.5 text-sm mono focus:border-[color:var(--color-accent)] outline-none"
      />
    </div>
  );
}

function Stat({ label, value, good, bad }) {
  return (
    <div>
      <div className="text-[color:var(--color-muted)] text-xs">{label}</div>
      <div className={good ? "text-[color:var(--color-up)]" : bad ? "text-[color:var(--color-down)]" : ""}>{value}</div>
    </div>
  );
}
