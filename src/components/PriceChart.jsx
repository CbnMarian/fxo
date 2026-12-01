"use client";

// Grafic SVG simplu, fără librării: linia prețului + două medii mobile.
// Îl desenăm cu mâna ca să rămână ușor și să înțelegi exact ce se afișează.

function buildPath(values, { width, height, min, max, pad }) {
  const n = values.length;
  const span = max - min || 1;
  const innerW = width - pad * 2;
  const innerH = height - pad * 2;
  let d = "";
  let started = false;
  for (let i = 0; i < n; i++) {
    const v = values[i];
    if (v == null) continue;
    const x = pad + (i / (n - 1)) * innerW;
    const y = pad + innerH - ((v - min) / span) * innerH;
    d += `${started ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)} `;
    started = true;
  }
  return d;
}

export default function PriceChart({ series, sma20, sma50, height = 280 }) {
  if (!series || series.length < 2) {
    return <div className="text-[color:var(--color-muted)] text-sm">Fără date de afișat.</div>;
  }
  const width = 760;
  const pad = 8;
  const closes = series.map((p) => p.close);

  const all = [...closes, ...sma20.filter(Boolean), ...sma50.filter(Boolean)];
  const min = Math.min(...all);
  const max = Math.max(...all);

  const cfg = { width, height, min, max, pad };
  const pricePath = buildPath(closes, cfg);
  const s20Path = buildPath(sma20, cfg);
  const s50Path = buildPath(sma50, cfg);

  const first = closes[0];
  const liveUp = closes[closes.length - 1] >= first;

  return (
    <div className="w-full overflow-hidden">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" preserveAspectRatio="none">
        <path d={pricePath} fill="none" stroke={liveUp ? "var(--color-up)" : "var(--color-down)"} strokeWidth="1.6" />
        <path d={s20Path} fill="none" stroke="var(--color-accent)" strokeWidth="1" opacity="0.8" />
        <path d={s50Path} fill="none" stroke="var(--color-warn)" strokeWidth="1" opacity="0.7" strokeDasharray="3 3" />
      </svg>
      <div className="flex gap-4 text-xs mt-2 text-[color:var(--color-muted)] mono">
        <span className="flex items-center gap-1"><span className="inline-block w-3 h-[2px]" style={{ background: "var(--color-text)" }} /> preț</span>
        <span className="flex items-center gap-1"><span className="inline-block w-3 h-[2px]" style={{ background: "var(--color-accent)" }} /> SMA 20</span>
        <span className="flex items-center gap-1"><span className="inline-block w-3 h-[2px]" style={{ background: "var(--color-warn)" }} /> SMA 50</span>
        <span className="ml-auto">max {max.toFixed(4)} · min {min.toFixed(4)}</span>
      </div>
    </div>
  );
}
