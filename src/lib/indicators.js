// Indicatori tehnici — funcții pure peste un șir de prețuri (close).
// Toate întorc un șir de aceeași lungime ca inputul, cu `null` acolo unde
// nu există încă destulă istorie ca să se poată calcula valoarea.
// Nimic magic: sunt formulele standard, scrise clar ca să le înțelegi.

// Media mobilă simplă (SMA) — media ultimelor `period` prețuri.
// E cel mai simplu indicator de trend: dacă prețul e peste SMA, trend urcător.
export function sma(values, period) {
  const out = new Array(values.length).fill(null);
  let sum = 0;
  for (let i = 0; i < values.length; i++) {
    sum += values[i];
    if (i >= period) sum -= values[i - period];
    if (i >= period - 1) out[i] = sum / period;
  }
  return out;
}

// Media mobilă exponențială (EMA) — ca SMA, dar dă mai multă greutate
// prețurilor recente. Reacționează mai repede la mișcări.
export function ema(values, period) {
  const out = new Array(values.length).fill(null);
  const k = 2 / (period + 1);
  let prev = null;
  for (let i = 0; i < values.length; i++) {
    if (i < period - 1) continue;
    if (prev === null) {
      // prima valoare EMA = SMA pe primele `period` elemente
      let sum = 0;
      for (let j = i - period + 1; j <= i; j++) sum += values[j];
      prev = sum / period;
    } else {
      prev = values[i] * k + prev * (1 - k);
    }
    out[i] = prev;
  }
  return out;
}

// RSI (Relative Strength Index) — măsoară cât de „supraîncălzit" sau
// „supravândut" e prețul, pe scala 0..100.
//   > 70  = supraîncălzit (a urcat mult, posibil corecție)
//   < 30  = supravândut (a scăzut mult, posibil revenire)
// ATENȚIE: nu e un semnal de cumpărare/vânzare singur. E doar context.
export function rsi(values, period = 14) {
  const out = new Array(values.length).fill(null);
  if (values.length <= period) return out;

  let gain = 0;
  let loss = 0;
  // media inițială a câștigurilor/pierderilor pe primele `period` variații
  for (let i = 1; i <= period; i++) {
    const diff = values[i] - values[i - 1];
    if (diff >= 0) gain += diff;
    else loss -= diff;
  }
  let avgGain = gain / period;
  let avgLoss = loss / period;
  out[period] = avgLoss === 0 ? 100 : 100 - 100 / (1 + avgGain / avgLoss);

  // netezire Wilder pentru restul
  for (let i = period + 1; i < values.length; i++) {
    const diff = values[i] - values[i - 1];
    const g = diff >= 0 ? diff : 0;
    const l = diff < 0 ? -diff : 0;
    avgGain = (avgGain * (period - 1) + g) / period;
    avgLoss = (avgLoss * (period - 1) + l) / period;
    out[i] = avgLoss === 0 ? 100 : 100 - 100 / (1 + avgGain / avgLoss);
  }
  return out;
}

// Ultima valoare non-null dintr-un șir de indicator (helper pentru UI).
export function last(series) {
  for (let i = series.length - 1; i >= 0; i--) {
    if (series[i] !== null && series[i] !== undefined) return series[i];
  }
  return null;
}
