# FXO

Panou intern de analiză și jurnal. Next.js.

## Rulare locală

```bash
nvm use            # Node 22 (vezi .nvmrc)
npm install
npm run dev        # http://localhost:3000
```

## Ce face

- Afișează serii de preț zilnice pentru câteva perechi valutare (date BCE via Frankfurter, gratuit, fără cheie).
- Calculează indicatori (SMA 20/50, RSI) și generează un raport în limbaj clar.
- Jurnal de **paper trading** cu bani virtuali: poziții cu stop-loss obligatoriu, mărime calculată din riscul asumat, statistici.

Starea de paper trading se ține local în browser (localStorage). Nimic nu pleacă pe server.

## Structură

- `src/lib/fx.js` — stratul de date (schimbi sursa doar aici).
- `src/lib/indicators.js` — SMA, EMA, RSI (funcții pure).
- `src/lib/analysis.js` — raportul în limbaj clar.
- `src/lib/paper.js` — motorul de paper trading.
- `src/app/page.js` — dashboard-ul.

## Notă

Instrument educativ, bani virtuali. Nu e sfat de investiții.
