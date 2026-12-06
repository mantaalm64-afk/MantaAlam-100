/* MantaAlam taxi booking form.
   Prices: [hotel, Marsa Alam airport car, minivan, Hurghada airport car, minivan] in EUR per car, one way,
   airport fee included. null = price on WhatsApp. Edit the list below to change a price.
   Short rides (RIDE) are per person from hotels in the Port Ghalib area (Marsa Alam car price 12):
   children 5-11 half price, under 5 free, minimum 2 people. */
(function () {
  var H = [["The Three Corners Sea Beach", 12, 24, 62, 124], ["Abu Dabbab", 24, 48, 80, 160], ["Akassia Sentido", 22, 44, 62, 124], ["Akassia Swiss Resort", 22, 44, 62, 124], ["Alam B&B Hostel", 25, 50, 70, 140], ["Alexander the Great Resort", 22, 44, 65, 130], ["Amarina Jannah Resort", 12, 24, 62, 124], ["Amarina Queen Resort", 20, 40, 75, 150], ["Beach Safari Resort", 22, 44, 80, 160], ["Berenice Town", 52, 104, 124, 248], ["Best Western Solitaire", 22, 44, null, null], ["Blend Elphinstone", 20, 40, 80, 160], ["Bliss Nada Beach Resort", 17, 34, 75, 150], ["Blue Lagoon", 32, 64, 92, 184], ["Blue Reef", 19, 38, 80, 160], ["Blue Vision Diving Hotel", 25, 50, 70, 140], ["Brayka Bay", 20, 40, 80, 160], ["Calimera Akassia", 30, 60, 50, 100], ["Cardina Beach Resort (ex Aurora Bay)", 22, 44, 80, 160], ["Casa Blue Resort", 16, 32, 75, 150], ["Casa Mare Resort", 16, 32, 75, 150], ["Cleopatra Signature Marsa Alam", 22, 44, null, null], ["Concorde Moreen Beach", 19, 38, 75, 150], ["Coral Hills Resort", 22, 44, 62, 124], ["Crystal Beach Resort", 19, 38, 65, 130], ["Deep Blue Inn", 25, 50, 80, 160], ["Deep South Eco Lodge", 27, 54, 85, 170], ["Diamond Beach by Pearl Resort", 22, 44, null, null], ["Diving Station Reef Villa", 22, 44, 70, 140], ["Dolphin Continental Hotel", 25, 50, null, null], ["Dolphin Hotel Tourism", 22, 44, null, null], ["Dream Lagoon", 32, 64, 92, 184], ["Dreams Beach Resort", 27, 54, 52, 104], ["Eco Lodge Bedouin Valley", 27, 54, 70, 140], ["El Quseir Hotel", 27, 54, 50, 100], ["Fanadir Resort", 27, 54, 50, 100], ["Fantazia", 40, 80, 92, null], ["Flamenco Beach Resort", 29, 58, 50, 100], ["Floriana Dream Lagoon", 32, 64, 92, 184], ["Floriana Emerald Lagoon", 32, 64, 80, 160], ["Gemma Beach Resort", 32, 64, 92, 184], ["Gorgonia Resort", 42, 84, 100, 200], ["Hamata (town and harbour)", 58, 116, 112, 224], ["Hilton Marsa Alam Nubian", 19, 38, 75, 150], ["Hotelux Oriental Coast", 20, 40, 52, 104], ["Jaz Costa Mares", 12, 24, 62, 124], ["Jaz Elite Amara", 12, 24, 62, 124], ["Jaz Elite Maraya Resort", 12, 24, 62, 124], ["Jaz Elite Riviera", 12, 24, 62, 124], ["Jaz Lamaya Resort", 12, 24, 62, 124], ["Jaz Neo Dar El Madina", 12, 24, 62, 124], ["Jaz Neo Grand Marsa (Resta)", 12, 24, 62, 124], ["Jaz Neo Reef", 12, 24, 62, 124], ["Jaz Samaya", 12, 24, 62, 124], ["Jaz Solaya", 12, 24, 62, 124], ["Julia Beach", 22, 44, 70, 140], ["La Casa Guest House", 25, 50, 85, 170], ["Lady Queen Apartments", 22, 44, 70, 140], ["Laguna Beach Resort", 27, 54, 70, 140], ["Lahami Bay", 52, 104, 112, 224], ["Lazuli Hotel", 22, 44, 62, 124], ["Light House Marsa Alam", 25, 50, 70, 140], ["Malikia Resort Abu Dabbab", 20, 40, 80, 160], ["Mangrove Bay Resort", 27, 54, 52, 104], ["Marina Lodge Port Ghalib", 12, 24, 62, 124], ["Marina Residence Port Ghalib", 12, 24, 62, 124], ["Marsa Alam town", 25, 50, 85, 170], ["Marsa Nakari", 27, 54, 92, 184], ["Marsa Shagara Village", 19, 38, 75, 150], ["Moon Resort Marsa Alam", 22, 44, 70, 140], ["Mövenpick Resort El Quseir", 29, 58, 62, 124], ["Novotel Resort", 20, 40, 62, 124], ["Onatti Beach", 25, 50, 52, 104], ["Oriental Bay", 20, 40, 62, 124], ["Oyster Bay Beach", 19, 38, 65, 130], ["Pensée Royal Garden Beach", 22, 44, null, null], ["Pickalbatros Oasis", 12, 24, 62, 124], ["Pickalbatros Palace", 12, 24, 62, 124], ["Pickalbatros Sands", 12, 24, 62, 124], ["Pickalbatros Sea World", 22, 44, 62, 124], ["Pickalbatros Villaggio Portofino", 20, 40, 75, 150], ["Pickalbatros Vita Portofino", 20, 40, 75, 150], ["Port Ghalib Marina", 12, 24, 62, 124], ["Protels Crystal Beach Resort", 20, 40, 65, 130], ["Radisson Marina Port Ghalib", 12, 24, 62, 124], ["Rayhana Guest House", 25, 50, 85, null], ["Red Sea Hotel Marsa Alam", 25, 50, null, null], ["Reef House Marsa Alam", 25, 50, 65, 130], ["Reef Oasis Suakin", 32, 64, 92, 184], ["Rohanou Beach Resort & Ecolodge", 27, 54, 52, 104], ["Roots Red Sea", 25, 50, null, null], ["Royal Brayka Beach Resort", 20, 40, 80, 160], ["Sataya Resort", 22, 44, 80, 160], ["Sea Dream Hotel El Quseir", 27, 54, null, null], ["Sea View House Marsa Alam", 27, 54, 70, 140], ["Sentido Reef Oasis Suakin", 32, 64, null, null], ["Serina Beach", 32, 64, null, null], ["Shams Alam", 42, 84, 100, 200], ["Shoni Bay", 17, 34, 72, 144], ["Silver Beach Red Sea Resort", 27, 54, 52, 104], ["Solymar Reef", 12, 24, 52, 104], ["Steigenberger Alaya", 12, 24, 62, 124], ["Steigenberger Coraya", 12, 24, 62, 124], ["Sultan Palace", 27, 54, null, null], ["Sunrise Anjum", 32, 64, 92, 184], ["Swisstouch Oriental Resort", 22, 44, null, null], ["Swissôtel Resort El Quseir", 29, 58, 62, 124], ["The Oasis Marsa Alam", 19, 38, 80, 160], ["Three Corners Equinox El Naaba", 20, 40, 80, 160], ["Three Corners Fayrouz Plaza", 12, 24, 62, 124], ["Three Corners Happy Life", 20, 40, 75, 150], ["Tondoba Ecolodge (Deep South Diving)", 32, 64, null, null], ["True Beach Resort", 32, 64, 92, 184], ["Tui Blue Samaya", 12, 24, null, null], ["Utopia Resort", 24, 48, 62, 124], ["Veraclub Emerald Lagoon", 34, 68, null, null], ["Wadi Lahami Village", 52, 104, 112, 224], ["Wadi Lahmy Azur", 52, 104, 112, 224], ["Wadi Sabarah Lodge", 20, 40, 80, 160], ["Zabargad", 52, 104, null, null]];
  var RIDE = { pg: 7, ad: 15 };
  var WA = "201141488101";
  var T = {
    en: { h: "Book your taxi", sub: "Fixed price per car · airport fee included · pay on the day", subR: "Fixed price per person · pay on the day",
      arr: "Arrival", dep: "Departure", ride: "Short ride", air: "Airport", to: "Where to?", rmf: "Marsa Alam", hrg: "Hurghada", rmfL: "Marsa Alam (RMF)", hrgL: "Hurghada (HRG)",
      hotel: "Your hotel", ph: "Type your hotel name…", none: "Not in the list? Keep your hotel name and we'll send you the price on WhatsApp.", base: "our base",
      pax: "People", adL: "Adults", kidL: "Children", infL: "Under 5", half: "½ price", free: "free", car: "Car", van: "Minivan", more: "More than 8 people? Write to us on WhatsApp.",
      date: "Date", tA: "Landing time", tD: "Pickup time", price: "Your price", ask: "on WhatsApp", per: "per car, one way", pp: "per person", btn: "Book on WhatsApp",
      min: "Short rides are for 2 or more people.",
      hi: "Hi Meko! 👋 I'd like to book a taxi:", fN: "Flight", mAd: "Adults", mKid: "Children (5–11)", mInf: "Under 5 years", prN: "Price", pay: "pay on the day",
      ref: "Ref", sent: "Sent via mantaalam.com", loc: "en-GB", req: "Please fill in this field.", less: "Fewer", plus: "More" },
    de: { h: "Taxi buchen", sub: "Festpreis pro Auto · inkl. Flughafengebühr · Zahlung am Tag", subR: "Festpreis pro Person · Zahlung am Tag",
      arr: "Ankunft", dep: "Abreise", ride: "Kurzfahrt", air: "Flughafen", to: "Wohin?", rmf: "Marsa Alam", hrg: "Hurghada", rmfL: "Marsa Alam (RMF)", hrgL: "Hurghada (HRG)",
      hotel: "Ihr Hotel", ph: "Hotelnamen eingeben…", none: "Nicht in der Liste? Lassen Sie Ihren Hotelnamen stehen, wir schicken Ihnen den Preis per WhatsApp.", base: "unser Standort",
      pax: "Personen", adL: "Erwachsene", kidL: "Kinder", infL: "Unter 5", half: "½ Preis", free: "gratis", car: "Auto", van: "Minivan", more: "Mehr als 8 Personen? Schreiben Sie uns per WhatsApp.",
      date: "Datum", tA: "Landezeit", tD: "Abholzeit", price: "Ihr Preis", ask: "per WhatsApp", per: "pro Auto, einfache Fahrt", pp: "pro Person", btn: "Per WhatsApp buchen",
      min: "Kurzfahrten sind ab 2 Personen buchbar.",
      hi: "Hallo Meko! 👋 Ich möchte ein Taxi buchen:", fN: "Flug", mAd: "Erwachsene", mKid: "Kinder (5–11)", mInf: "Unter 5 Jahren", prN: "Preis", pay: "Zahlung am Tag",
      ref: "Ref", sent: "Gesendet über mantaalam.com", loc: "de-DE", req: "Bitte füllen Sie dieses Feld aus.", less: "Weniger", plus: "Mehr" },
    it: { h: "Prenota il taxi", sub: "Prezzo fisso ad auto · tassa aeroportuale inclusa · paghi il giorno stesso", subR: "Prezzo fisso a persona · paghi il giorno stesso",
      arr: "Arrivo", dep: "Partenza", ride: "Corsa breve", air: "Aeroporto", to: "Dove?", rmf: "Marsa Alam", hrg: "Hurghada", rmfL: "Marsa Alam (RMF)", hrgL: "Hurghada (HRG)",
      hotel: "Il tuo hotel", ph: "Scrivi il nome dell'hotel…", none: "Non è in lista? Lascia il nome dell'hotel e ti mandiamo il prezzo su WhatsApp.", base: "la nostra base",
      pax: "Persone", adL: "Adulti", kidL: "Bambini", infL: "Sotto i 5", half: "½ prezzo", free: "gratis", car: "Auto", van: "Minivan", more: "Più di 8 persone? Scrivici su WhatsApp.",
      date: "Data", tA: "Ora di atterraggio", tD: "Ora di partenza", price: "Il tuo prezzo", ask: "su WhatsApp", per: "ad auto, solo andata", pp: "a persona", btn: "Prenota su WhatsApp",
      min: "Le corse brevi sono da 2 persone in su.",
      hi: "Ciao Meko! 👋 Vorrei prenotare un taxi:", fN: "Volo", mAd: "Adulti", mKid: "Bambini (5–11)", mInf: "Sotto i 5 anni", prN: "Prezzo", pay: "pagamento il giorno stesso",
      ref: "Rif", sent: "Inviato da mantaalam.com", loc: "it-IT", req: "Compila questo campo.", less: "Meno", plus: "Più" },
    pl: { h: "Zarezerwuj taksówkę", sub: "Stała cena za auto · z opłatą lotniskową · płatność w dniu przejazdu", subR: "Stała cena za osobę · płatność w dniu przejazdu",
      arr: "Przylot", dep: "Wylot", ride: "Krótki kurs", air: "Lotnisko", to: "Dokąd?", rmf: "Marsa Alam", hrg: "Hurghada", rmfL: "Marsa Alam (RMF)", hrgL: "Hurghada (HRG)",
      hotel: "Twój hotel", ph: "Wpisz nazwę hotelu…", none: "Nie ma go na liście? Zostaw nazwę hotelu, a podamy cenę na WhatsAppie.", base: "nasza baza",
      pax: "Osoby", adL: "Dorośli", kidL: "Dzieci", infL: "Poniżej 5 lat", half: "½ ceny", free: "gratis", car: "Auto", van: "Minivan", more: "Więcej niż 8 osób? Napisz do nas na WhatsAppie.",
      date: "Data", tA: "Godzina lądowania", tD: "Godzina odbioru", price: "Twoja cena", ask: "na WhatsAppie", per: "za auto, w jedną stronę", pp: "za osobę", btn: "Rezerwuj przez WhatsApp",
      min: "Krótkie kursy są dla minimum 2 osób.",
      hi: "Cześć Meko! 👋 Chcę zarezerwować taksówkę:", fN: "Lot", mAd: "Dorośli", mKid: "Dzieci (5–11)", mInf: "Poniżej 5 lat", prN: "Cena", pay: "płatność w dniu przejazdu",
      ref: "Nr", sent: "Wysłano z mantaalam.com", loc: "pl-PL", req: "Wypełnij to pole.", less: "Mniej", plus: "Więcej" },
    cs: { h: "Rezervujte taxi", sub: "Pevná cena za auto · letištní poplatek v ceně · platba v den jízdy", subR: "Pevná cena za osobu · platba v den jízdy",
      arr: "Přílet", dep: "Odlet", ride: "Krátká jízda", air: "Letiště", to: "Kam?", rmf: "Marsa Alam", hrg: "Hurghada", rmfL: "Marsa Alam (RMF)", hrgL: "Hurghada (HRG)",
      hotel: "Váš hotel", ph: "Napište název hotelu…", none: "Není v seznamu? Nechte název hotelu a cenu vám pošleme přes WhatsApp.", base: "naše základna",
      pax: "Osoby", adL: "Dospělí", kidL: "Děti", infL: "Mladší 5 let", half: "½ ceny", free: "zdarma", car: "Auto", van: "Minivan", more: "Více než 8 osob? Napište nám přes WhatsApp.",
      date: "Datum", tA: "Čas přistání", tD: "Čas vyzvednutí", price: "Vaše cena", ask: "přes WhatsApp", per: "za auto, jedním směrem", pp: "za osobu", btn: "Rezervovat přes WhatsApp",
      min: "Krátké jízdy jsou pro 2 a více osob.",
      hi: "Ahoj Meko! 👋 Chci si rezervovat taxi:", fN: "Let", mAd: "Dospělí", mKid: "Děti (5–11)", mInf: "Mladší 5 let", prN: "Cena", pay: "platba v den jízdy",
      ref: "Č.", sent: "Odesláno z mantaalam.com", loc: "cs-CZ", req: "Vyplňte prosím toto pole.", less: "Méně", plus: "Více" }
  };
  var L = T[document.documentElement.lang] || T.en;
  var box = document.getElementById("taxiBook");
  if (!box) return;

  var css = ".tb{background:var(--sand,#F4EBDC);border-radius:18px;padding:clamp(16px,3vw,24px);margin:16px 0 26px;scroll-margin-top:90px}" +
    ".tb h2{margin:0 0 2px}.tb-sub{margin:0 0 14px;color:var(--muted,#56687A);font-size:.85rem}" +
    ".tb-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;margin-bottom:12px}" +
    ".tb-lab{display:block;font-size:.8rem;font-weight:700;color:var(--navy,#0C2C42);margin:0 0 5px}.tb-lab small{font-weight:500;color:var(--muted,#56687A);margin-inline-start:6px}" +
    ".tb-in{font:500 16px var(--sans,system-ui);padding:12px;border:1px solid #D6CBB6;border-radius:12px;background:#fff;color:var(--ink,#17242F);width:100%;min-height:48px}" +
    ".tb-in:focus{outline:2px solid var(--ocean,#14628C);outline-offset:1px}" +
    ".tb-seg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}.tb-seg[hidden]{display:none}.tb-seg label{cursor:pointer;display:block}.tb-seg input{position:absolute;opacity:0;pointer-events:none}" +
    ".tb-seg span{display:flex;align-items:center;justify-content:center;gap:6px;min-height:46px;height:100%;border:1px solid #D6CBB6;background:#fff;border-radius:12px;padding:8px 10px;font-weight:700;font-size:.95rem;color:var(--navy,#0C2C42);text-align:center;line-height:1.2}" +
    ".tb-seg input:checked+span{border-color:var(--navy,#0C2C42);background:var(--navy,#0C2C42);color:#fff}" +
    ".tb-seg input:focus-visible+span{outline:2px solid var(--ocean,#14628C);outline-offset:2px}.tb-seg.sm span{font-size:.9rem;min-height:44px}" +
    ".tb-seg.three{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.tb-seg.three span{flex-direction:column;gap:2px;padding:8px 4px;font-size:.85rem;min-height:56px}.tb-seg.three i{font-style:normal;font-size:1.15rem;line-height:1}" +
    ".tb-cb{position:relative;margin-bottom:12px}.tb-list{position:absolute;z-index:30;left:0;right:0;top:100%;margin:4px 0 0;padding:4px;list-style:none;background:#fff;border:1px solid #D6CBB6;border-radius:12px;max-height:290px;overflow-y:auto;box-shadow:0 10px 30px rgba(12,44,66,.16)}" +
    ".tb-list li{display:flex;justify-content:space-between;gap:12px;padding:11px 10px;border-radius:8px;cursor:pointer;font:500 .95rem var(--sans,system-ui);color:var(--ink,#17242F)}" +
    ".tb-list li b{font-family:var(--serif,Georgia);color:var(--navy,#0C2C42);white-space:nowrap}.tb-list li em{font-style:normal;color:var(--coral,#E9705E);font-size:.78rem;margin-inline-start:6px}" +
    ".tb-list li[aria-selected=true],.tb-list li:hover{background:#EEF5F8}.tb-list .tb-none{cursor:default;color:var(--muted,#56687A);font-size:.85rem}" +
    ".tb-ppl{background:#fff;border:1px solid #D6CBB6;border-radius:12px;padding:2px 6px 2px 12px;margin-bottom:12px}" +
    ".tb-pr{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:48px;padding:4px 0}.tb-pr+.tb-pr{border-top:1px solid #EFE7D8}" +
    ".tb-pt{font-weight:700;color:var(--navy,#0C2C42);font-size:.95rem}.tb-pt small{display:block;font-weight:500;color:var(--muted,#56687A);font-size:.78rem}" +
    ".tb-st{display:flex;align-items:center;gap:4px;flex:none}.tb-st button{width:38px;height:38px;border-radius:50%;border:1px solid #D6CBB6;background:var(--sand,#F4EBDC);font:700 1.2rem/1 var(--sans,system-ui);color:var(--navy,#0C2C42);cursor:pointer}" +
    ".tb-st button:disabled{opacity:.35;cursor:default}.tb-st output{min-width:28px;text-align:center;font:700 1.1rem var(--sans,system-ui);color:var(--navy,#0C2C42)}" +
    ".tb-tot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 18px;margin-top:4px;padding:14px 16px;background:#fff;border-radius:14px;border:1px solid #E2D9C8}" +
    ".tb-tot .tb-pl{font-size:.8rem;color:var(--muted,#56687A);font-weight:700}.tb-tot .tb-pv{display:block;font:700 2rem/1.05 var(--serif,Georgia);color:var(--navy,#0C2C42)}" +
    ".tb-tot .tb-rt{display:block;font-size:.8rem;color:var(--muted,#56687A)}.tb-tot .btn{flex:none}" +
    ".tb-err{color:#B42318;font-size:.85rem;font-weight:600;margin:8px 0 0}" +
    "@media(max-width:600px){.tb-tot{flex-direction:column;align-items:stretch}.tb-tot .btn{justify-content:center}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function norm(s) { s = String(s).toLowerCase(); try { s = s.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (e) {} return s.replace(/[^a-z0-9]+/g, " ").trim(); }
  function pill(name, val, text, emo, on) {
    return '<label><input type="radio" name="' + name + '" value="' + val + '"' + (on ? " checked" : "") + '><span>' + (emo ? "<i aria-hidden=\"true\">" + emo + "</i>" : "") + esc(text) + "</span></label>";
  }
  function step(id, label) {
    return '<div class="tb-pr"><span class="tb-pt" id="' + id + 'L">' + esc(label) + '<small id="' + id + 'S"></small></span>' +
      '<span class="tb-st"><button type="button" data-k="' + id + '" data-d="-1" aria-label="' + esc(L.less + " – " + label) + '">−</button>' +
      '<output id="' + id + 'N" aria-live="polite"></output>' +
      '<button type="button" data-k="' + id + '" data-d="1" aria-label="' + esc(L.plus + " – " + label) + '">+</button></span></div>';
  }

  box.className = "tb";
  box.innerHTML =
    '<h2>' + esc(L.h) + '</h2><p class="tb-sub" id="tbSub">' + esc(L.sub) + '</p>' +
    '<form id="tbForm" novalidate>' +
    '<div class="tb-seg three" role="radiogroup" aria-label="' + esc(L.h) + '">' +
      pill("tbDir", "a", L.arr, "✈️", true) + pill("tbDir", "d", L.dep, "🏨") + pill("tbDir", "r", L.ride, "🚕") + '</div>' +
    '<div class="tb-cb"><label class="tb-lab" for="tbHotel">' + esc(L.hotel) + '</label>' +
      '<input class="tb-in" id="tbHotel" type="search" autocomplete="off" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="tbList" placeholder="' + esc(L.ph) + '">' +
      '<ul class="tb-list" id="tbList" role="listbox" hidden></ul></div>' +
    '<span class="tb-lab" id="tbAirL">' + esc(L.air) + '</span>' +
    '<div class="tb-seg sm" id="tbAirG" role="radiogroup" aria-labelledby="tbAirL">' + pill("tbAir", "r", L.rmf, "", true) + pill("tbAir", "h", L.hrg) + '</div>' +
    '<div class="tb-seg sm" id="tbToG" role="radiogroup" aria-labelledby="tbAirL" hidden>' + pill("tbTo", "pg", "Port Ghalib", "", true) + pill("tbTo", "ad", "Abu Dabbab") + '</div>' +
    '<span class="tb-lab">' + esc(L.pax) + '<small id="tbVeh"></small></span>' +
    '<div class="tb-ppl">' + step("tbAd", L.adL) + step("tbKid", L.kidL) + step("tbInf", L.infL) + '</div>' +
    '<div class="tb-row"><div><label class="tb-lab" for="tbDate">' + esc(L.date) + '</label><input class="tb-in" id="tbDate" type="date"></div>' +
      '<div><label class="tb-lab" for="tbTime" id="tbTimeL">' + esc(L.tA) + '</label><input class="tb-in" id="tbTime" type="time"></div></div>' +
    '<div class="tb-tot"><div><span class="tb-pl">' + esc(L.price) + '</span><span class="tb-pv" id="tbPrice">–</span><span class="tb-rt" id="tbRoute"></span></div>' +
    '<button class="btn btn-wa" type="submit"><svg aria-hidden="true"><use href="#i-wa"/></svg><span>' + esc(L.btn) + '</span></button></div>' +
    '<p class="tb-err" id="tbErr" hidden></p></form>';

  function $(id) { return document.getElementById(id); }
  var form = $("tbForm"), hin = $("tbHotel"), list = $("tbList"), veh = $("tbVeh"), sub = $("tbSub"),
      price = $("tbPrice"), route = $("tbRoute"), dt = $("tbDate"), tm = $("tbTime"), tl = $("tbTimeL"), err = $("tbErr");
  var chosen = null, active = -1, shown = [];
  var N = { tbAd: 2, tbKid: 0, tbInf: 0 }, MIN = { tbAd: 1, tbKid: 0, tbInf: 0 }, MAXP = 8;
  function radio(n) { return form.querySelector('input[name="' + n + '"]:checked').value; }
  function setR(n, v) { var r = form.querySelector('input[name="' + n + '"][value="' + v + '"]'); if (r) r.checked = true; }
  try {
    var qs = new URLSearchParams(location.search), qa = qs.get("air"), qr = qs.get("ride");
    if (qa === "r" || qa === "h") setR("tbAir", qa);
    if (qr === "pg" || qr === "ad") { setR("tbDir", "r"); setR("tbTo", qr); }
  } catch (e) {}
  try { var t = new Date(); t.setMinutes(t.getMinutes() - t.getTimezoneOffset()); dt.min = t.toISOString().slice(0, 10); } catch (e) {}

  function isRide() { return radio("tbDir") === "r"; }
  function total() { return N.tbAd + N.tbKid + N.tbInf; }
  /* Car: up to 3 adults/children; a child under 5 can ride along as the 4th person. */
  function isVan() { var s = N.tbAd + N.tbKid; return s > 3 || total() > 4; }
  function near(h) { return h && h[1] === 12; }
  function rate() { return RIDE[radio("tbTo")]; }
  function cost(h) {
    if (!h) return null;
    if (isRide()) { if (!near(h) || total() < 2) return null; var r = rate(); return N.tbAd * r + N.tbKid * r / 2; }
    return h[radio("tbAir") === "r" ? (isVan() ? 2 : 1) : (isVan() ? 4 : 3)];
  }
  function eur(v) { var d = v % 1 ? 2 : 0; try { return new Intl.NumberFormat(L.loc, { style: "currency", currency: "EUR", minimumFractionDigits: d, maximumFractionDigits: d }).format(v); } catch (e) { return "€" + v; } }
  function where() { return isRide() ? (radio("tbTo") === "pg" ? "Port Ghalib" : "Abu Dabbab") : (radio("tbAir") === "r" ? L.rmfL : L.hrgL); }
  function path(ht) { return radio("tbDir") === "a" ? where() + " → " + ht : ht + " → " + where(); }

  function update() {
    var ride = isRide();
    for (var k in N) {
      $(k + "N").textContent = N[k];
      form.querySelector('[data-k="' + k + '"][data-d="-1"]').disabled = N[k] <= MIN[k];
      form.querySelector('[data-k="' + k + '"][data-d="1"]').disabled = total() >= MAXP;
    }
    $("tbAdS").textContent = "12+";
    $("tbKidS").textContent = "5–11" + (ride ? " · " + L.half : "");
    $("tbInfS").textContent = ride ? L.free : "0–4";
    veh.textContent = ride ? "" : "· " + (isVan() ? L.van : L.car);
    sub.textContent = ride ? L.subR : L.sub;
    $("tbAirL").textContent = ride ? L.to : L.air;
    $("tbAirG").hidden = ride; $("tbToG").hidden = !ride;
    tl.textContent = radio("tbDir") === "a" ? L.tA : L.tD;
    var p = cost(chosen), ht = chosen ? chosen[0] : (hin.value.trim() || L.hotel);
    price.textContent = p ? eur(p) : (hin.value.trim() && !(ride && total() < 2) ? L.ask : "–");
    route.textContent = path(ht) + (ride ? " · " + eur(rate()) + " " + L.pp + (total() < 2 ? " · " + L.min : "") : (p ? " · " + L.per : ""));
    if (!list.hidden) render();
  }
  form.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("button[data-k]") : null;
    if (!b) return;
    var k = b.getAttribute("data-k"), d = +b.getAttribute("data-d");
    if (d > 0 && total() >= MAXP) { err.textContent = L.more; err.hidden = false; return; }
    if (d < 0 && N[k] <= MIN[k]) return;
    N[k] += d; err.hidden = true; update();
  });

  function render() {
    var q = norm(hin.value), out = [];
    for (var i = 0; i < H.length; i++) { if (!q || norm(H[i][0]).indexOf(q) > -1) out.push(H[i]); }
    shown = out; if (active >= out.length) active = out.length - 1;
    list.innerHTML = out.length ? out.map(function (h, i) {
      var p = isRide() ? (near(h) ? rate() : null) : cost(h);
      return '<li role="option" id="tbo' + i + '" data-i="' + i + '" aria-selected="' + (i === active) + '"><span>' + esc(h[0]) +
        (h === H[0] ? "<em>" + esc(L.base) + "</em>" : "") + "</span><b>" + (p ? eur(p) : esc(L.ask)) + "</b></li>";
    }).join("") : '<li class="tb-none">' + esc(L.none) + "</li>";
    hin.setAttribute("aria-activedescendant", active > -1 ? "tbo" + active : "");
  }
  function open() { list.hidden = false; hin.setAttribute("aria-expanded", "true"); render(); }
  function close() { list.hidden = true; hin.setAttribute("aria-expanded", "false"); active = -1; }
  function pick(h) { chosen = h; hin.value = h[0]; close(); update(); }
  function match() { var q = norm(hin.value); chosen = null; for (var i = 0; i < H.length; i++) if (norm(H[i][0]) === q) chosen = H[i]; }

  hin.addEventListener("focus", open);
  hin.addEventListener("input", function () { active = -1; match(); open(); update(); });
  hin.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); if (list.hidden) open(); active = Math.min(shown.length - 1, active + 1); render(); var a = $("tbo" + active); if (a) a.scrollIntoView({ block: "nearest" }); }
    else if (e.key === "ArrowUp") { e.preventDefault(); active = Math.max(0, active - 1); render(); var b = $("tbo" + active); if (b) b.scrollIntoView({ block: "nearest" }); }
    else if (e.key === "Enter" && !list.hidden && active > -1 && shown[active]) { e.preventDefault(); pick(shown[active]); }
    else if (e.key === "Escape") close();
  });
  list.addEventListener("mousedown", function (e) { e.preventDefault(); });
  list.addEventListener("click", function (e) { var li = e.target.closest("li[data-i]"); if (li) pick(shown[+li.getAttribute("data-i")]); });
  document.addEventListener("click", function (e) { if (!box.contains(e.target)) close(); });
  hin.addEventListener("blur", function () { setTimeout(close, 120); });
  form.addEventListener("change", function (e) { if (/^tb(Dir|Air|To)$/.test(e.target.name)) { err.hidden = true; update(); } });

  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("[data-air],[data-ride]") : null;
    if (!a) return; e.preventDefault();
    if (a.hasAttribute("data-ride")) { setR("tbDir", "r"); setR("tbTo", a.getAttribute("data-ride")); }
    else { if (isRide()) setR("tbDir", "a"); setR("tbAir", a.getAttribute("data-air")); }
    update(); box.scrollIntoView({ behavior: "smooth", block: "start" }); setTimeout(function () { hin.focus(); }, 400);
  });

  function fmt(s) { var p = s.split("-"); if (p.length !== 3) return s; try { return new Intl.DateTimeFormat(L.loc, { weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(new Date(+p[0], +p[1] - 1, +p[2])); } catch (e) { return p[2] + "." + p[1] + "." + p[0]; } }
  function ref(s) { var a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", r = ""; for (var i = 0; i < 3; i++) r += a.charAt(Math.floor(Math.random() * a.length)); var p = s.split("-"); return "TX-" + (p.length === 3 ? p[2] + p[1] : "") + "-" + r; }

  form.addEventListener("submit", function (e) {
    e.preventDefault(); err.hidden = true;
    var need = [hin, dt, tm];
    for (var i = 0; i < need.length; i++) if (!need[i].value.trim()) { err.textContent = L.req; err.hidden = false; need[i].focus(); return; }
    var ride = isRide(), arr = radio("tbDir") === "a", ht = hin.value.trim(), p = cost(chosen);
    if (ride && total() < 2) { err.textContent = L.min; err.hidden = false; return; }
    var ppl = L.mAd + ": " + N.tbAd + (N.tbKid ? " · " + L.mKid + ": " + N.tbKid : "") + (N.tbInf ? " · " + L.mInf + ": " + N.tbInf : "");
    var m = L.hi + "\n\n🚕 *" + path(ht) + "*\n" +
      "📅 " + fmt(dt.value) + " · 🕐 " + tm.value + " (" + (arr ? L.tA : L.tD) + ")" +
      "\n👥 " + ppl + (ride ? "" : "\n🚗 " + (isVan() ? L.van : L.car)) + (arr ? "\n✈️ " + L.fN + ": " : "") +
      "\n\n💶 *" + L.prN + ": " + (p ? eur(p) : L.ask) + "*" +
      (p ? " (" + (ride ? eur(rate()) + " " + L.pp : L.per) + ", " + L.pay + ")" : "") +
      "\n\n" + L.ref + ": " + ref(dt.value) + "\n_" + L.sent + "_";
    var url = "https://wa.me/" + WA + "?text=" + encodeURIComponent(m);
    var w = window.open(url, "_blank"); if (w) { w.opener = null; } else { location.href = url; }
  });

  update();
})();
