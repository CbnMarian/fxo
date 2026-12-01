// Transformă cifrele (preț + indicatori) într-un raport în limbaj clar.
// Scopul: să ÎNVEȚI să citești piața, nu să-ți dea semnale de cumpărare.
// De aceea fiecare rând e descriptiv ("ce se întâmplă"), nu imperativ
// ("cumpără"). Decizia rămâne mereu a ta.

import { sma, rsi, last } from "./indicators";

export function analyze(series) {
  const closes = series.map((p) => p.close);
  const n = closes.length;
  if (n < 30) return { ready: false, notes: ["Prea puține date ca să analizăm."] };

  const price = closes[n - 1];
  const prev = closes[n - 2];
  const dayChange = ((price - prev) / prev) * 100;

  const sma20 = sma(closes, 20);
  const sma50 = sma(closes, 50);
  const rsi14 = rsi(closes, 14);

  const s20 = last(sma20);
  const s50 = last(sma50);
  const r = last(rsi14);

  const notes = [];

  // Trend: poziția prețului față de mediile mobile.
  if (s20 && s50) {
    if (price > s20 && s20 > s50) notes.push("Trend urcător: prețul e peste ambele medii mobile (20 și 50). Cumpărătorii conduc.");
    else if (price < s20 && s20 < s50) notes.push("Trend coborâtor: prețul e sub ambele medii mobile. Vânzătorii conduc.");
    else notes.push("Trend neclar / lateral: prețul se zbate în jurul mediilor. Piața ezită, cele mai multe greșeli se fac acum.");
  }

  // RSI: context de supraîncălzire, NU semnal.
  if (r != null) {
    if (r >= 70) notes.push(`RSI ${r.toFixed(0)}: supraîncălzit. A urcat mult repede. Nu înseamnă "vinde", înseamnă "atenție, o corecție e mai probabilă".`);
    else if (r <= 30) notes.push(`RSI ${r.toFixed(0)}: supravândut. A scăzut mult repede. Nu înseamnă "cumpără", înseamnă "atenție, o revenire e mai probabilă".`);
    else notes.push(`RSI ${r.toFixed(0)}: zonă neutră. Nici supraîncălzit, nici supravândut.`);
  }

  // Volatilitate simplă: amplitudinea ultimelor 14 zile.
  const window = closes.slice(-14);
  const hi = Math.max(...window);
  const lo = Math.min(...window);
  const range = ((hi - lo) / lo) * 100;
  notes.push(`Amplitudine ultimele 14 zile: ${range.toFixed(2)}%. Cu cât mai mare, cu atât mișcările sunt mai bruște, deci stop-loss-ul trebuie mai larg și poziția mai mică.`);

  // Lecția zilei — un reminder de disciplină, rotit după zi.
  const lessons = [
    "Regula nr. 1: decide stop-loss-ul ÎNAINTE de a intra, nu după ce ai pierdut.",
    "Nu mări poziția ca să recuperezi o pierdere. Așa se sparg conturile.",
    "O zi verde din noroc nu e abilitate. Contează media pe luni, nu o zi.",
    "Dacă nu poți explica în scris de ce intri, nu intra.",
    "Riscul mic te ține în joc. Cei care sar pe tot contul dispar repede.",
  ];
  const lesson = lessons[new Date().getDate() % lessons.length];

  return {
    ready: true,
    price,
    dayChange,
    sma20: s20,
    sma50: s50,
    rsi: r,
    notes,
    lesson,
  };
}
