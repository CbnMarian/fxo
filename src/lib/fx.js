// Stratul de date valutare (server-side).
//
// Sursa pentru MVP: Frankfurter (https://frankfurter.dev) — gratuit, FĂRĂ cheie,
// cursuri de referință BCE, date ZILNICE. Perfect ca să pornim fără bătăi de cap.
//
// Limitări de știut:
//   - doar date zilnice (nu intraday). Bun pentru învățat analiză swing/trend.
//   - doar valute din lista BCE (EUR, USD, GBP, JPY, CHF, AUD, CAD...).
// Când vrei intraday (grafic pe minute/ore), schimbăm DOAR acest fișier cu un
// provider cu cheie gratuită (ex. Twelve Data). Restul aplicației nu se atinge.

const BASE = "https://api.frankfurter.dev/v1";

// Perechile pe care le urmărim în MVP. `from`/`to` sunt coduri ISO de valută.
export const PAIRS = [
  { id: "EURUSD", from: "EUR", to: "USD", label: "EUR / USD" },
  { id: "GBPUSD", from: "GBP", to: "USD", label: "GBP / USD" },
  { id: "USDJPY", from: "USD", to: "JPY", label: "USD / JPY" },
  { id: "USDCHF", from: "USD", to: "CHF", label: "USD / CHF" },
  { id: "AUDUSD", from: "AUD", to: "USD", label: "AUD / USD" },
  { id: "EURGBP", from: "EUR", to: "GBP", label: "EUR / GBP" },
];

export function getPair(id) {
  return PAIRS.find((p) => p.id === id) || PAIRS[0];
}

function fmtDate(d) {
  return d.toISOString().slice(0, 10);
}

// Întoarce seria zilnică de prețuri pentru o pereche, pe ultimele `days` zile.
// Rezultat: { pair, from, to, series: [{ date, close }, ...] } ordonat crescător.
export async function getSeries(pairId, days = 180) {
  const pair = getPair(pairId);
  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - days);

  const url = `${BASE}/${fmtDate(start)}..${fmtDate(end)}?base=${pair.from}&symbols=${pair.to}`;
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`Frankfurter a răspuns ${res.status}`);
  const data = await res.json();

  const series = Object.entries(data.rates || {})
    .map(([date, obj]) => ({ date, close: obj[pair.to] }))
    .filter((p) => typeof p.close === "number")
    .sort((a, b) => (a.date < b.date ? -1 : 1));

  return { pair: pair.id, from: pair.from, to: pair.to, label: pair.label, series };
}
