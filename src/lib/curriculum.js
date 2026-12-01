// Curriculum FXO — de la începător la pro, cap-coadă.
// Ton: onest, fără hype, fără promisiuni. Explică ce se întâmplă în piață și
// DE CE, nu „cum te îmbogățești”. Fiecare lecție e scurtă și la obiect.
//
// Model de conținut (blocuri): fiecare lecție are `blocks`, un șir de:
//   { k: "p",    t: "paragraf" }
//   { k: "h",    t: "subtitlu" }
//   { k: "ul",   t: ["punct", "punct"] }
//   { k: "warn", t: "capcană / pericol" }
//   { k: "tip",  t: "sfat practic" }
//   { k: "key",  t: ["ce reții", "ce reții"] }   // caseta verde de final

export const MODULES = [
  {
    id: "baze",
    title: "1 · Bazele",
    subtitle: "Ce e piața și cum funcționează, fără jargon.",
    lessons: [
      {
        id: "ce-e-forex",
        title: "Ce e Forex și o pereche valutară",
        minutes: 4,
        blocks: [
          { k: "p", t: "Forex (FX) e piața unde se schimbă o monedă pe alta. E cea mai mare piață din lume, se tranzacționează non-stop de luni până vineri, în trilioane pe zi." },
          { k: "p", t: "Nu cumperi „o monedă” singură, ci întotdeauna o PERECHE. EUR/USD înseamnă „cât costă 1 euro în dolari”. Dacă EUR/USD = 1.0894, un euro costă 1.0894 dolari." },
          { k: "h", t: "Prima și a doua monedă" },
          { k: "ul", t: [
            "Prima monedă (EUR) = moneda de bază. Pe ea o cumperi sau o vinzi.",
            "A doua (USD) = moneda de cotare. În ea e exprimat prețul.",
            "Dacă EUR/USD urcă, euro s-a întărit față de dolar. Dacă scade, euro s-a slăbit.",
          ] },
          { k: "tip", t: "În panoul FXO vezi fix asta: EUR/USD, GBP/USD etc. cu prețul real BCE. Uită-te la EUR/USD acum și întreabă-te: euro e mai scump sau mai ieftin decât ieri?" },
          { k: "key", t: [
            "Tranzacționezi mereu o pereche, nu o monedă singură.",
            "Prețul = cât costă prima monedă, exprimat în a doua.",
          ] },
        ],
      },
      {
        id: "long-short",
        title: "A cumpăra și a vinde (long / short)",
        minutes: 4,
        blocks: [
          { k: "p", t: "În piață poți câștiga și când crește, și când scade. Asta derutează la început, hai simplu:" },
          { k: "h", t: "BUY (long) = pariezi că urcă" },
          { k: "p", t: "Cumperi la 1.0894 și speri să vinzi mai scump, de exemplu la 1.0950. Diferența e profitul tău." },
          { k: "h", t: "SELL (short) = pariezi că scade" },
          { k: "p", t: "Vinzi la 1.0894 (chiar dacă nu „ai” euro, brokerul îți permite) și speri să răscumperi mai ieftin, la 1.0850. Diferența e profitul." },
          { k: "warn", t: "Faptul că poți câștiga și pe scădere nu te face mai deștept decât piața. Dublează doar numărul de moduri în care poți greși. Majoritatea pierd pentru că intră în ambele direcții fără plan." },
          { k: "key", t: [
            "Long = pariezi pe urcare. Short = pariezi pe scădere.",
            "Direcția fără un motiv scris e doar ghicit.",
          ] },
        ],
      },
      {
        id: "pips-lot-levier",
        title: "Pips, lot și levier (atenție la levier)",
        minutes: 6,
        blocks: [
          { k: "p", t: "Astea trei decid cât câștigi sau pierzi. Dacă le înțelegi, ești deja peste 80% din începători." },
          { k: "h", t: "Pip = unitatea de mișcare" },
          { k: "p", t: "Un pip e cea mai mică mișcare standard de preț (la EUR/USD, a 4-a zecimală: de la 1.0894 la 1.0895 = 1 pip). ATENȚIE: pips NU sunt bani. „Am făcut 100 de pips” nu spune nimic fără lot." },
          { k: "h", t: "Lot = mărimea poziției" },
          { k: "p", t: "Lotul spune cât valorează fiecare pip în bani. Lot mare = fiecare pip valorează mult (câștigi sau pierzi repede). Lot mic = mișcări mici în bani. De aceea cineva poate face 100 pips și câștiga 10$, iar altul 1000$." },
          { k: "h", t: "Levier = sabie cu două tăișuri" },
          { k: "p", t: "Levierul îți permite să controlezi o poziție mare cu bani puțini. 1:100 înseamnă că 100$ îți mișcă cât 10.000$. Sună grozav, nu? Problema: amplifică și pierderile la fel de mult." },
          { k: "warn", t: "Levierul mare e motivul #1 pentru care conturile se sparg. O mișcare mică în contra ta, cu levier mare, îți șterge tot contul. Comentariul corect de pe YouTube spunea: „leverage kills accounts faster than bad strategy”. E adevărat." },
          { k: "key", t: [
            "Pips = mișcare, nu bani. Lotul transformă pips în bani.",
            "Levierul amplifică și câștigul, și pierderea. Tratează-l cu frică.",
          ] },
        ],
      },
      {
        id: "spread-broker",
        title: "Spread, bid/ask și cum câștigă brokerul",
        minutes: 4,
        blocks: [
          { k: "p", t: "Când deschizi platforma reală vezi două prețuri, nu unul: bid (la cât poți vinde) și ask (la cât poți cumpăra). Diferența dintre ele = spread." },
          { k: "p", t: "Spread-ul e costul tău ascuns. Intri deja pe un mic minus, egal cu spread-ul. De-asta overtrading-ul (prea multe trade-uri) te mănâncă: plătești spread de fiecare dată." },
          { k: "h", t: "Cum câștigă brokerul" },
          { k: "ul", t: [
            "Din spread (la fiecare trade al tău).",
            "Uneori din comision fix pe trade.",
            "Unii brokeri necinstiți câștigă chiar din pierderile tale (ești pe partea opusă lor).",
          ] },
          { k: "tip", t: "De-aceea grupurile de semnale te împing să tranzacționezi des: iau comision de la broker din volumul tău. Câștigă dacă tu pierzi." },
          { k: "key", t: [
            "Fiecare trade are un cost (spread). Mai multe trade-uri = mai multe costuri.",
            "Alege broker REGLEMENTAT (FCA, CySEC, ASIC). Restul e risc inutil.",
          ] },
        ],
      },
    ],
  },
  {
    id: "risc",
    title: "2 · Managementul riscului",
    subtitle: "Partea care chiar face diferența. Mai importantă decât orice strategie.",
    lessons: [
      {
        id: "regula-1",
        title: "Regula 1%: de ce pierzi puțin ca să câștigi mult",
        minutes: 5,
        blocks: [
          { k: "p", t: "Traderii profitabili nu câștigă pentru că ghicesc mai bine. Câștigă pentru că pierd PUȚIN când greșesc și câștigă MULT când au dreptate. Asta e tot secretul, și nu are legătură cu predicția." },
          { k: "h", t: "Regula: nu risca mai mult de 1-2% din cont pe un trade" },
          { k: "p", t: "Dacă ai 10.000$ și riști 1%, pierderea maximă pe un trade e 100$. Poți greși de 10 ori la rând și tot ai 90% din cont. Poți învăța, poți supraviețui." },
          { k: "p", t: "Cine riscă 20% pe trade: 5 greșeli la rând (care se întâmplă oricui) și contul e zero. Gata, afară din joc. Nu mai apuci să devii bun." },
          { k: "warn", t: "Panoul FXO blochează intenționat riscul la maxim 2% pe trade. Nu e o limitare, e scutul care te ține în joc destul cât să înveți." },
          { k: "key", t: [
            "Riscul mic te ține în joc. În joc = ai timp să devii bun.",
            "Supraviețuirea e înaintea profitului. Mereu.",
          ] },
        ],
      },
      {
        id: "stop-loss",
        title: "Stop-loss: linia pe care nu o negociezi",
        minutes: 5,
        blocks: [
          { k: "p", t: "Stop-loss-ul e un ordin care închide automat poziția la o pierdere prestabilită. E centura ta de siguranță. Fără el, o singură mișcare te poate rade." },
          { k: "h", t: "Regula de aur" },
          { k: "p", t: "Decizi stop-loss-ul ÎNAINTE să intri, nu după ce ai intrat în minus. Când ești deja pe pierdere, mintea ta te va minți („mai aștept puțin, sigur revine”). Așa se transformă o pierdere mică într-una care îți sparge contul." },
          { k: "warn", t: "Cea mai scumpă frază din trading: „îl mut puțin stop-loss-ul, sigur se întoarce”. Nu. Dacă îl muți, nu mai ai stop-loss, ai o speranță. Speranța nu e strategie." },
          { k: "tip", t: "În FXO nu poți deschide o poziție fără stop-loss. Intenționat. Te antrenează la singurul obicei care contează." },
          { k: "key", t: [
            "Stop-loss OBLIGATORIU, decis înainte de intrare.",
            "Nu muta niciodată stop-loss-ul mai departe ca să eviți pierderea.",
          ] },
        ],
      },
      {
        id: "position-sizing",
        title: "Mărimea poziției din risc (nu din feeling)",
        minutes: 6,
        blocks: [
          { k: "p", t: "Aici se leagă totul. Mărimea poziției NU se alege după „cât de sigur mă simt”. Se CALCULEAZĂ din riscul pe care ți-l asumi și din unde e stop-loss-ul." },
          { k: "h", t: "Formula pe care o folosește și FXO" },
          { k: "ul", t: [
            "Riscul în bani = cont × procent (ex: 10.000$ × 1% = 100$).",
            "Riscul pe unitate = distanța de la intrare la stop-loss.",
            "Mărimea poziției = risc în bani ÷ risc pe unitate.",
          ] },
          { k: "p", t: "Efectul: oricât de departe pui stop-loss-ul, pierderea maximă rămâne FIXĂ, exact procentul ales. Stop larg = poziție mică. Stop strâns = poziție mai mare. Riscul în bani nu se schimbă." },
          { k: "tip", t: "În formularul FXO, pe măsură ce completezi, îți arată „pierdere maximă dacă atinge SL”. Ăla e numărul care contează, nu mărimea poziției în sine." },
          { k: "key", t: [
            "Poziția se calculează din risc, nu din emoție.",
            "Stop mai larg nu înseamnă risc mai mare, înseamnă poziție mai mică.",
          ] },
        ],
      },
      {
        id: "risk-reward",
        title: "Risk / reward: de ce poți pierde des și tot fi pe plus",
        minutes: 5,
        blocks: [
          { k: "p", t: "Risk/reward (R:R) = cât riști față de cât urmărești să câștigi. Dacă riști 100$ ca să câștigi 200$, ai un R:R de 1:2." },
          { k: "p", t: "Magia: cu 1:2, poți avea dreptate doar în 40% din cazuri și tot ești pe plus. Din 10 trade-uri: 4 câștigi (×200 = 800$), 6 pierzi (×100 = 600$). Net +200$. Ai greșit mai des decât ai nimerit și tot ai câștigat." },
          { k: "warn", t: "De-asta „win rate-ul” mare din reclame e înșelător. Cineva cu 90% win rate dar care riscă 500$ ca să câștige 50$ se sparge la prima pierdere mare. Contează R:R × win rate, nu doar unul." },
          { k: "key", t: [
            "Nu trebuie să ai dreptate des. Trebuie ca win-urile să fie mai mari ca pierderile.",
            "Urmărește R:R de minim 1:1.5 - 1:2. Sub 1:1 e greu de supraviețuit.",
          ] },
        ],
      },
    ],
  },
  {
    id: "tehnica",
    title: "3 · Analiza tehnică",
    subtitle: "Cum citești graficul. Context, nu glob de cristal.",
    lessons: [
      {
        id: "trend",
        title: "Trendul: prietenul tău până se termină",
        minutes: 5,
        blocks: [
          { k: "p", t: "Trendul e direcția generală a prețului. Trei stări: urcător, coborâtor, lateral (fără direcție clară)." },
          { k: "ul", t: [
            "Trend urcător = maxime tot mai înalte și minime tot mai înalte.",
            "Trend coborâtor = maxime tot mai joase și minime tot mai joase.",
            "Lateral = se zbate între aceleași niveluri. Aici se fac cele mai multe greșeli.",
          ] },
          { k: "p", t: "Zicala „the trend is your friend”: e mai ușor și mai sigur să tranzacționezi ÎN direcția trendului decât împotriva lui. Să prinzi exact vârful sau fundul e jocul celor care se sparg." },
          { k: "tip", t: "În FXO, raportul zilnic îți spune direct dacă trendul e urcător, coborâtor sau neclar, pe baza poziției prețului față de mediile mobile." },
          { k: "key", t: [
            "Identifică întâi trendul. Tranzacționează cu el, nu contra lui.",
            "Lateral = zona de capcane. Dacă nu e clar, nu intra.",
          ] },
        ],
      },
      {
        id: "suport-rezistenta",
        title: "Suport și rezistență",
        minutes: 5,
        blocks: [
          { k: "p", t: "Suportul e un nivel de preț unde, istoric, cumpărătorii au intervenit și prețul a revenit în sus (ca o podea). Rezistența e invers: un nivel unde vânzătorii au oprit urcarea (ca un tavan)." },
          { k: "p", t: "Nu sunt linii magice. Sunt zone unde mulți participanți iau decizii, pentru că le văd și ei. Devin importante pentru că toți se uită la ele." },
          { k: "p", t: "Când prețul sparge un nivel important, acesta adesea își schimbă rolul: un tavan spart devine podea, și invers." },
          { k: "warn", t: "Suportul/rezistența nu garantează nimic. Sunt zone de probabilitate, nu ziduri. Pune mereu stop-loss dincolo de nivel, nu te baza doar pe el." },
          { k: "key", t: [
            "Suport = podea probabilă. Rezistență = tavan probabil.",
            "Sunt zone de decizie, nu certitudini. Tot ai nevoie de stop-loss.",
          ] },
        ],
      },
      {
        id: "medii-mobile",
        title: "Mediile mobile (SMA / EMA)",
        minutes: 4,
        blocks: [
          { k: "p", t: "O medie mobilă e media prețului pe ultimele N zile, recalculată mereu. Netează zgomotul și arată direcția de fond." },
          { k: "ul", t: [
            "SMA (simplă) = media egală a ultimelor N prețuri.",
            "EMA (exponențială) = dă mai multă greutate prețurilor recente, reacționează mai repede.",
            "Prețul peste medie = presiune de urcare. Sub medie = presiune de scădere.",
          ] },
          { k: "p", t: "Combinația clasică: o medie rapidă (ex 20) și una lentă (ex 50). Când cea rapidă e peste cea lentă, trend urcător. Când trece sub, posibilă schimbare." },
          { k: "tip", t: "Pe graficul FXO vezi deja SMA 20 (linie) și SMA 50 (punctată). Observă cum prețul le respectă sau le sparge." },
          { k: "key", t: [
            "Mediile mobile = busolă de trend, nu semnal de intrare.",
            "Prețul față de medie îți spune cine conduce: cumpărătorii sau vânzătorii.",
          ] },
        ],
      },
      {
        id: "rsi",
        title: "RSI: context, nu ordin de cumpărare",
        minutes: 4,
        blocks: [
          { k: "p", t: "RSI (0-100) măsoară cât de repede și de mult a urcat sau a scăzut prețul recent. Peste 70 = „supraîncălzit”. Sub 30 = „supravândut”." },
          { k: "warn", t: "GREȘEALA clasică a începătorului: „RSI 75, deci vând”. NU. Într-un trend puternic, RSI poate sta supraîncălzit zile întregi în timp ce prețul urcă în continuare. RSI e CONTEXT, nu semnal de acțiune." },
          { k: "p", t: "Folosire corectă: RSI supravândut într-un trend urcător poate semnala o oportunitate de a intra ÎN direcția trendului, nu împotriva lui. Mereu combinat cu altceva, niciodată singur." },
          { k: "tip", t: "Raportul FXO îți spune valoarea RSI și îți reamintește că e doar context, nu îți zice „cumpără”. Intenționat." },
          { k: "key", t: [
            "RSI = cât de întins e prețul, nu încotro merge.",
            "Niciun indicator singur nu e semnal. Toate sunt context.",
          ] },
        ],
      },
    ],
  },
  {
    id: "fundamental",
    title: "4 · De ce se mișcă piața",
    subtitle: "Analiza fundamentală. Forțele reale din spatele prețului.",
    lessons: [
      {
        id: "dobanzi",
        title: "Dobânzile băncilor centrale: motorul #1 în forex",
        minutes: 6,
        blocks: [
          { k: "p", t: "Dacă reții un singur lucru fundamental despre forex, ăsta e: valutele se mișcă în mare parte după dobânzile stabilite de băncile centrale (BCE pentru euro, Fed pentru dolar, etc.)." },
          { k: "p", t: "Logica: banii curg spre unde sunt plătiți mai bine. Dacă Fed crește dobânda, dolarul devine mai atractiv (randament mai mare), deci cererea de dolari crește, deci dolarul se întărește." },
          { k: "ul", t: [
            "Dobândă în creștere într-o țară = moneda ei tinde să se întărească.",
            "Dobândă în scădere = moneda tinde să se slăbească.",
            "Contează și AȘTEPTĂRILE, nu doar decizia. Piața se mișcă înainte, pe anticipare.",
          ] },
          { k: "tip", t: "De-asta un trader serios știe mereu când e următoarea ședință BCE / Fed. Sunt zilele cu cele mai mari mișcări." },
          { k: "key", t: [
            "Diferența de dobândă dintre două țări mișcă perechea lor valutară.",
            "Piața reacționează la așteptări, nu doar la fapte.",
          ] },
        ],
      },
      {
        id: "stiri-calendar",
        title: "Știrile economice și calendarul economic",
        minutes: 5,
        blocks: [
          { k: "p", t: "Anumite date economice mișcă piața brusc și puternic. Un trader le cunoaște și le respectă." },
          { k: "ul", t: [
            "Inflația (CPI) - decide ce vor face băncile cu dobânzile.",
            "Piața muncii (NFP în SUA) - sănătatea economiei, mișcă dolarul masiv.",
            "PIB, vânzări cu amănuntul, deciziile de dobândă - toate sunt zile roșii în calendar.",
          ] },
          { k: "p", t: "Un „calendar economic” (ex. pe sites ca ForexFactory, Investing) îți arată când ies aceste date și cât de importante sunt. E unealta de bază a fundamentalistului." },
          { k: "warn", t: "Un comentariu bun de pe YouTube spunea adevărul: analiza tehnică e validă DOAR când nu iese o știre majoră. Pe un NFP, graficul tău frumos nu contează, prețul sare 100 de pips într-o secundă. Mulți începători intră fix atunci și se rad." },
          { k: "key", t: [
            "Știi mereu ce știri majore ies azi. Pe ele, piața devine imprevizibilă.",
            "Mulți traderi NU tranzacționează în timpul știrilor mari. E o decizie validă.",
          ] },
        ],
      },
      {
        id: "risk-on-off",
        title: "Risk-on / risk-off și aurul",
        minutes: 5,
        blocks: [
          { k: "p", t: "Piețele au „stări de spirit”. Când totul e bine și investitorii sunt curajoși, se cheamă risk-on: banii merg spre active riscante. Când e frică (criză, război, recesiune), e risk-off: banii fug spre siguranță." },
          { k: "h", t: "Safe havens (adăposturi)" },
          { k: "ul", t: [
            "În risk-off, banii fug spre: dolar american, francul elvețian (CHF), yenul japonez (JPY) și AUR.",
            "De-asta aurul urcă adesea când e panică în lume. E văzut ca valoare care nu dispare.",
          ] },
          { k: "p", t: "Aurul (XAU/USD, „GOLD” din grupurile de semnale) e extrem de volatil tocmai pentru că reacționează la frică, dobânzi și dolar deodată. Spectaculos pentru poze, periculos pentru începători." },
          { k: "key", t: [
            "Risk-on = curaj, bani spre risc. Risk-off = frică, bani spre siguranță.",
            "Aurul și CHF/JPY/USD sunt adăposturi în vreme de panică.",
          ] },
        ],
      },
    ],
  },
  {
    id: "psihologie",
    title: "5 · Psihologia",
    subtitle: "Aici se pierd banii de fapt. Nu în grafic, în capul tău.",
    lessons: [
      {
        id: "frica-lacomie",
        title: "Frica și lăcomia: cei doi dușmani",
        minutes: 5,
        blocks: [
          { k: "p", t: "Aproape toate greșelile de trading vin din două emoții: frica și lăcomia. Strategia bună e ușoară pe hârtie. Grea e execuția ei când ai bani reali în joc și inima bate." },
          { k: "ul", t: [
            "Frica te face să ieși prea devreme dintr-un câștig (vinzi un winner de teamă).",
            "Frica te face să nu intri deloc, deși planul zicea să intri.",
            "Lăcomia te face să ții o poziție prea mult („mai urcă puțin”) până se întoarce.",
            "Lăcomia te face să riști prea mult, să recuperezi mai repede.",
          ] },
          { k: "p", t: "Un comentariu real spunea exact: „fear makes you cut winners, greed makes you hold losers”. Ăsta e tiparul care distruge conturi." },
          { k: "key", t: [
            "Planul se face la rece. Se execută disciplinat, nu după emoția de moment.",
            "Dacă simți frică sau lăcomie intensă, poziția ta e probabil prea mare.",
          ] },
        ],
      },
      {
        id: "revenge-overtrading",
        title: "Revenge trading și overtrading",
        minutes: 4,
        blocks: [
          { k: "h", t: "Revenge trading (trading din răzbunare)" },
          { k: "p", t: "Ai pierdut un trade, te enervezi, și intri imediat în altul, mai mare, ca să recuperezi. Ăsta e cel mai rapid mod de a transforma o pierdere mică într-un dezastru. Piața nu îți datorează nimic." },
          { k: "h", t: "Overtrading (prea multe trade-uri)" },
          { k: "p", t: "Intri în zeci de trade-uri din plictiseală sau din nevoia de acțiune. Fiecare costă spread. Plus, forțezi intrări fără motiv bun. Mai multe trade-uri ≠ mai mult profit. Adesea invers." },
          { k: "warn", t: "Regula simplă: după o pierdere, ia o pauză. Nu intra imediat ca să „repari”. Cei care fac revenge trading sunt exact comentariile disperate de pe YouTube." },
          { k: "key", t: [
            "După o pierdere, pauză. Niciodată intrare din răzbunare.",
            "Calitatea trade-urilor bate cantitatea. Mai puține și mai bune.",
          ] },
        ],
      },
      {
        id: "fomo-semnale",
        title: "FOMO și de ce grupurile de semnale te distrug",
        minutes: 5,
        blocks: [
          { k: "p", t: "FOMO = frica de a rata (Fear Of Missing Out). Vezi o mișcare mare, nu ești în ea, și sari târziu, fix când se termină. Clasic." },
          { k: "h", t: "Grupurile de semnale, pe înțeles" },
          { k: "p", t: "Îți dau „calluri” („cumpără GOLD acum”). Problema nu e doar că semnalele sunt adesea proaste, ci că NU ÎNVEȚI NIMIC. Îți închiriezi creierul altuia. Când semnalele se opresc sau greșesc, ești pierdut, și ai pierdut și banii." },
          { k: "ul", t: [
            "Îți arată doar săptămânile câștigătoare, niciodată pe cele pierdute.",
            "Îți arată „pips” fără lot size, ca să pară enorm și de neverificat.",
            "Câștigă din abonamentul tău și din comision de la broker, deci din volumul tău, nu din acuratețea lor.",
          ] },
          { k: "warn", t: "Dacă chiar făceau 5000+ pips pe săptămână constant, erau miliardari, nu vânzători de abonamente pe Telegram. Logica asta simplă îți salvează banii." },
          { k: "key", t: [
            "Semnalele nu te învață nimic. Abilitatea ta e singurul lucru care rămâne.",
            "Dovada reală = extras de cont verificat pe luni, nu un screenshot de Telegram.",
          ] },
        ],
      },
      {
        id: "jurnalul",
        title: "Jurnalul: oglinda care nu te minte",
        minutes: 4,
        blocks: [
          { k: "p", t: "Un jurnal de trading e locul unde notezi FIECARE trade: de ce ai intrat, unde a fost stop-loss, rezultatul, ce ai simțit. Pare plictisitor. E cea mai valoroasă unealtă pe care o ai." },
          { k: "p", t: "De ce? Pentru că memoria te minte. Ții minte câștigurile, uiți pierderile, și crezi că ești mai bun decât ești. Jurnalul îți arată adevărul: tiparele tale, greșelile repetate, dacă ești constant sau doar norocos." },
          { k: "tip", t: "FXO are jurnal integrat și te obligă să scrii „de ce intri” înainte de fiecare poziție. Plus statistici (win rate, profit factor) ca să vezi negru pe alb cine ești ca trader." },
          { k: "key", t: [
            "Dacă nu poți explica în scris de ce intri, nu intra.",
            "Jurnalul transformă experiența în lecție. Fără el, repeți aceleași greșeli.",
          ] },
        ],
      },
    ],
  },
  {
    id: "drumul",
    title: "6 · De la demo la pro",
    subtitle: "Drumul realist. Fără fantezii, cu cifrele adevărate.",
    lessons: [
      {
        id: "demo-strategie",
        title: "Demo, apoi construirea unei strategii",
        minutes: 5,
        blocks: [
          { k: "p", t: "Nimeni competent nu începe cu bani reali. Începi pe DEMO (bani virtuali, date reale), luni de zile, până ești constant pe plus. FXO e jurnalul tău de disciplină; un cont demo MT5 la un broker reglementat îți dă antrenamentul pe date live." },
          { k: "h", t: "Ce e o strategie (pe bune)" },
          { k: "p", t: "O strategie e un set de reguli clare, scrise: în ce condiții intru, unde pun stop-loss, unde iau profit, cât risc. Dacă nu o poți scrie pe o pagină, nu ai o strategie, ai improvizație." },
          { k: "key", t: [
            "Demo luni de zile înainte de orice ban real. Fără excepții.",
            "Strategie = reguli scrise. Improvizația e doar joc la noroc cu pași în plus.",
          ] },
        ],
      },
      {
        id: "backtesting",
        title: "Backtesting și capcana overfitting",
        minutes: 5,
        blocks: [
          { k: "p", t: "Backtesting = testezi o strategie pe date din trecut ca să vezi cum ar fi performat. Util, dar are o capcană uriașă pe care o pică aproape toți." },
          { k: "h", t: "Overfitting (supra-potrivirea)" },
          { k: "p", t: "Dacă ajustezi o strategie până arată perfect pe trecut, ai „memorat” trecutul, nu ai descoperit ceva real. Pe viitor pierde. Trecutul nu se repetă identic." },
          { k: "warn", t: "O strategie care arată 500% pe backtest e aproape sigur overfitted. Datele frumoase din reclame și din grupuri sunt fix asta: curba perfectă pe trecut, dezastru pe viitor." },
          { k: "p", t: "Test corect: verifici strategia pe o perioadă, apoi o testezi pe o perioadă DIFERITĂ pe care nu ai „reglat-o”. Dacă ține și acolo, poate ai ceva. Apoi demo live, luni." },
          { k: "key", t: [
            "Backtesting bun = verifică pe date pe care NU ai optimizat.",
            "Rezultate prea frumoase = aproape sigur overfitting. Suspectează-le.",
          ] },
        ],
      },
      {
        id: "prop-capital",
        title: "Prop firms și gâtul sticlei: capitalul",
        minutes: 6,
        blocks: [
          { k: "p", t: "Adevărul dur: din randament pe bani puțini NU faci capital mare. 20% pe an din 500$ = 100$. Ca să trăiești din trading îți trebuie ori capital mare al tău, ori capital împrumutat." },
          { k: "h", t: "Prop firms" },
          { k: "p", t: "Firme (FTMO, Topstep etc.) care îți dau banii LOR să tranzacționezi, dacă treci un test. Tu iei 70-90% din profit. E calea reală spre sume mari fără capital propriu mare." },
          { k: "warn", t: "Dar e grea: datele arată că doar ~5-10% trec testul din prima, și din 100 care cumpără testul, doar ~7 primesc vreodată bani. Nu e gratis, testele costă. E o cale validă, nu una ușoară." },
          { k: "key", t: [
            "Capitalul e gâtul sticlei. Fără el, randamentul nu te face să trăiești.",
            "Prop firms = capital împrumutat. Realist, dar greu de obținut.",
          ] },
        ],
      },
      {
        id: "asteptari",
        title: "Așteptări realiste (cifrele adevărate)",
        minutes: 5,
        blocks: [
          { k: "p", t: "Hai să închidem cu adevărul pe care nimeni din reclame nu ți-l spune, ca să pleci cu picioarele pe pământ:" },
          { k: "ul", t: [
            "70-90% dintre traderii retail pierd bani (date obligatorii de la brokeri).",
            "Doar 1-3% rămân constant profitabili pe 3+ ani.",
            "Drumul până la profit constant: 2-5 ani de practică serioasă, pentru cei care reușesc.",
            "Un trader foarte bun face 10-20% pe an, nu 500%. Buffett a făcut ~20%/an și e cel mai bun din istorie.",
          ] },
          { k: "p", t: "Nu-ți spun astea ca să te descurajez, ci ca să nu te înșele nimeni. Dacă privești trading-ul ca pe o abilitate de învățat în ani, ca să-ți crești banii mai bine, ai o șansă reală. Dacă îl privești ca pe o scurtătură spre bogăție, ești deja în capcană." },
          { k: "tip", t: "Cel mai sănătos mod de a gândi: nu „cum trăiesc din trading mâine”, ci „cum învăț să nu-mi pierd banii prostește și să-i cresc cu cap”. Aia e realizabil, și de acolo pleacă tot." },
          { k: "key", t: [
            "Majoritatea pierd. Minoritatea care reușește a muncit ani, cu disciplină.",
            "Scop sănătos: o abilitate pe termen lung, nu o scurtătură. Restul e marketing.",
          ] },
        ],
      },
    ],
  },
];

// Toate lecțiile aplatizate, cu referință la modul (pentru progres și navigare).
export const ALL_LESSONS = MODULES.flatMap((m) =>
  m.lessons.map((l) => ({ ...l, moduleId: m.id, moduleTitle: m.title }))
);

export const TOTAL_LESSONS = ALL_LESSONS.length;
