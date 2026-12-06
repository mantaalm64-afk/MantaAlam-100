/* MantaAlam taxi booking form.
   Prices: [hotel, Marsa Alam airport car, minivan, Hurghada airport car, minivan] in EUR per car, one way,
   airport fee included. null = price on WhatsApp. Edit the list below to change a price. */
(function () {
  var H = [["The Three Corners Sea Beach", 12, 24, 62, 124], ["Abu Dabbab", 24, 48, 80, 160], ["Akassia Sentido", 22, 44, 62, 124], ["Akassia Swiss Resort", 22, 44, 62, 124], ["Alam B&B Hostel", 25, 50, 70, 140], ["Alexander the Great Resort", 22, 44, 65, 130], ["Amarina Jannah Resort", 12, 24, 62, 124], ["Amarina Queen Resort", 20, 40, 75, 150], ["Beach Safari Resort", 22, 44, 80, 160], ["Berenice Town", 52, 104, 124, 248], ["Best Western Solitaire", 22, 44, null, null], ["Blend Elphinstone", 20, 40, 80, 160], ["Bliss Nada Beach Resort", 17, 34, 75, 150], ["Blue Lagoon", 32, 64, 92, 184], ["Blue Reef", 19, 38, 80, 160], ["Blue Vision Diving Hotel", 25, 50, 70, 140], ["Brayka Bay", 20, 40, 80, 160], ["Calimera Akassia", 30, 60, 50, 100], ["Cardina Beach Resort (ex Aurora Bay)", 22, 44, 80, 160], ["Casa Blue Resort", 16, 32, 75, 150], ["Casa Mare Resort", 16, 32, 75, 150], ["Cleopatra Signature Marsa Alam", 22, 44, null, null], ["Concorde Moreen Beach", 19, 38, 75, 150], ["Coral Hills Resort", 22, 44, 62, 124], ["Crystal Beach Resort", 19, 38, 65, 130], ["Deep Blue Inn", 25, 50, 80, 160], ["Deep South Eco Lodge", 27, 54, 85, 170], ["Diamond Beach by Pearl Resort", 22, 44, null, null], ["Diving Station Reef Villa", 22, 44, 70, 140], ["Dolphin Continental Hotel", 25, 50, null, null], ["Dolphin Hotel Tourism", 22, 44, null, null], ["Dream Lagoon", 32, 64, 92, 184], ["Dreams Beach Resort", 27, 54, 52, 104], ["Eco Lodge Bedouin Valley", 27, 54, 70, 140], ["El Quseir Hotel", 27, 54, 50, 100], ["Fanadir Resort", 27, 54, 50, 100], ["Fantazia", 40, 80, 92, null], ["Flamenco Beach Resort", 29, 58, 50, 100], ["Floriana Dream Lagoon", 32, 64, 92, 184], ["Floriana Emerald Lagoon", 32, 64, 80, 160], ["Gemma Beach Resort", 32, 64, 92, 184], ["Gorgonia Resort", 42, 84, 100, 200], ["Hamata (town and harbour)", 58, 116, 112, 224], ["Hilton Marsa Alam Nubian", 19, 38, 75, 150], ["Hotelux Oriental Coast", 20, 40, 52, 104], ["Jaz Costa Mares", 12, 24, 62, 124], ["Jaz Elite Amara", 12, 24, 62, 124], ["Jaz Elite Maraya Resort", 12, 24, 62, 124], ["Jaz Elite Riviera", 12, 24, 62, 124], ["Jaz Lamaya Resort", 12, 24, 62, 124], ["Jaz Neo Dar El Madina", 12, 24, 62, 124], ["Jaz Neo Grand Marsa (Resta)", 12, 24, 62, 124], ["Jaz Neo Reef", 12, 24, 62, 124], ["Jaz Samaya", 12, 24, 62, 124], ["Jaz Solaya", 12, 24, 62, 124], ["Julia Beach", 22, 44, 70, 140], ["La Casa Guest House", 25, 50, 85, 170], ["Lady Queen Apartments", 22, 44, 70, 140], ["Laguna Beach Resort", 27, 54, 70, 140], ["Lahami Bay", 52, 104, 112, 224], ["Lazuli Hotel", 22, 44, 62, 124], ["Light House Marsa Alam", 25, 50, 70, 140], ["Malikia Resort Abu Dabbab", 20, 40, 80, 160], ["Mangrove Bay Resort", 27, 54, 52, 104], ["Marina Lodge Port Ghalib", 12, 24, 62, 124], ["Marina Residence Port Ghalib", 12, 24, 62, 124], ["Marsa Alam town", 25, 50, 85, 170], ["Marsa Nakari", 27, 54, 92, 184], ["Marsa Shagara Village", 19, 38, 75, 150], ["Moon Resort Marsa Alam", 22, 44, 70, 140], ["Mövenpick Resort El Quseir", 29, 58, 62, 124], ["Novotel Resort", 20, 40, 62, 124], ["Onatti Beach", 25, 50, 52, 104], ["Oriental Bay", 20, 40, 62, 124], ["Oyster Bay Beach", 19, 38, 65, 130], ["Pensée Royal Garden Beach", 22, 44, null, null], ["Pickalbatros Oasis", 12, 24, 62, 124], ["Pickalbatros Palace", 12, 24, 62, 124], ["Pickalbatros Sands", 12, 24, 62, 124], ["Pickalbatros Sea World", 22, 44, 62, 124], ["Pickalbatros Villaggio Portofino", 20, 40, 75, 150], ["Pickalbatros Vita Portofino", 20, 40, 75, 150], ["Port Ghalib Marina", 12, 24, 62, 124], ["Protels Crystal Beach Resort", 20, 40, 65, 130], ["Radisson Marina Port Ghalib", 12, 24, 62, 124], ["Rayhana Guest House", 25, 50, 85, null], ["Red Sea Hotel Marsa Alam", 25, 50, null, null], ["Reef House Marsa Alam", 25, 50, 65, 130], ["Reef Oasis Suakin", 32, 64, 92, 184], ["Rohanou Beach Resort & Ecolodge", 27, 54, 52, 104], ["Roots Red Sea", 25, 50, null, null], ["Royal Brayka Beach Resort", 20, 40, 80, 160], ["Sataya Resort", 22, 44, 80, 160], ["Sea Dream Hotel El Quseir", 27, 54, null, null], ["Sea View House Marsa Alam", 27, 54, 70, 140], ["Sentido Reef Oasis Suakin", 32, 64, null, null], ["Serina Beach", 32, 64, null, null], ["Shams Alam", 42, 84, 100, 200], ["Shoni Bay", 17, 34, 72, 144], ["Silver Beach Red Sea Resort", 27, 54, 52, 104], ["Solymar Reef", 12, 24, 52, 104], ["Steigenberger Alaya", 12, 24, 62, 124], ["Steigenberger Coraya", 12, 24, 62, 124], ["Sultan Palace", 27, 54, null, null], ["Sunrise Anjum", 32, 64, 92, 184], ["Swisstouch Oriental Resort", 22, 44, null, null], ["Swissôtel Resort El Quseir", 29, 58, 62, 124], ["The Oasis Marsa Alam", 19, 38, 80, 160], ["Three Corners Equinox El Naaba", 20, 40, 80, 160], ["Three Corners Fayrouz Plaza", 12, 24, 62, 124], ["Three Corners Happy Life", 20, 40, 75, 150], ["Tondoba Ecolodge (Deep South Diving)", 32, 64, null, null], ["True Beach Resort", 32, 64, 92, 184], ["Tui Blue Samaya", 12, 24, null, null], ["Utopia Resort", 24, 48, 62, 124], ["Veraclub Emerald Lagoon", 34, 68, null, null], ["Wadi Lahami Village", 52, 104, 112, 224], ["Wadi Lahmy Azur", 52, 104, 112, 224], ["Wadi Sabarah Lodge", 20, 40, 80, 160], ["Zabargad", 52, 104, null, null]];
  var WA = "201141488101";
  var T = {
    en: { h: "Book your taxi", sub: "Fixed price per car, one way, airport fee included. No prepayment, pay on the day.",
      arr: "Arrival", arrS: "airport → hotel", dep: "Departure", depS: "hotel → airport",
      air: "Airport", rmf: "Marsa Alam (RMF)", hrg: "Hurghada (HRG)", hotel: "Your hotel", ph: "Type your hotel name…",
      none: "Not in the list? Keep your hotel name and we'll send you the price on WhatsApp.", base: "our base",
      pax: "Passengers", car: "Car", carS: "up to 3", van: "Minivan", vanS: "up to 8", more: "More than 8 people? Write to us on WhatsApp.",
      date: "Date", tA: "Landing time", tD: "Pickup time at the hotel", fl: "Flight number (optional)", name: "Your name",
      price: "Your price", ask: "on WhatsApp", per: "per car, one way", btn: "Book on WhatsApp",
      note: "You'll send these details on WhatsApp. We usually confirm within 2 hours.",
      hi: "Hi Meko! 👋 I'd like to book a taxi:", fN: "Flight", pN: "Passengers", nN: "Name", prN: "Price", pay: "pay on the day",
      ref: "Ref", sent: "Sent via mantaalam.com", loc: "en-GB", req: "Please fill in this field.", count: " hotels" },
    de: { h: "Taxi buchen", sub: "Festpreis pro Auto, einfache Fahrt, Flughafengebühr inklusive. Keine Vorauszahlung, Zahlung am Tag.",
      arr: "Ankunft", arrS: "Flughafen → Hotel", dep: "Abreise", depS: "Hotel → Flughafen",
      air: "Flughafen", rmf: "Marsa Alam (RMF)", hrg: "Hurghada (HRG)", hotel: "Ihr Hotel", ph: "Hotelnamen eingeben…",
      none: "Nicht in der Liste? Lassen Sie Ihren Hotelnamen stehen, wir schicken Ihnen den Preis per WhatsApp.", base: "unser Standort",
      pax: "Personen", car: "Auto", carS: "bis 3", van: "Minivan", vanS: "bis 8", more: "Mehr als 8 Personen? Schreiben Sie uns per WhatsApp.",
      date: "Datum", tA: "Landezeit", tD: "Abholzeit am Hotel", fl: "Flugnummer (optional)", name: "Ihr Name",
      price: "Ihr Preis", ask: "per WhatsApp", per: "pro Auto, einfache Fahrt", btn: "Per WhatsApp buchen",
      note: "Sie senden die Angaben per WhatsApp. Wir bestätigen meist innerhalb von 2 Stunden.",
      hi: "Hallo Meko! 👋 Ich möchte ein Taxi buchen:", fN: "Flug", pN: "Personen", nN: "Name", prN: "Preis", pay: "Zahlung am Tag",
      ref: "Ref", sent: "Gesendet über mantaalam.com", loc: "de-DE", req: "Bitte füllen Sie dieses Feld aus.", count: " Hotels" },
    it: { h: "Prenota il taxi", sub: "Prezzo fisso ad auto, solo andata, tassa aeroportuale inclusa. Nessun anticipo, paghi il giorno stesso.",
      arr: "Arrivo", arrS: "aeroporto → hotel", dep: "Partenza", depS: "hotel → aeroporto",
      air: "Aeroporto", rmf: "Marsa Alam (RMF)", hrg: "Hurghada (HRG)", hotel: "Il tuo hotel", ph: "Scrivi il nome dell'hotel…",
      none: "Non è in lista? Lascia il nome dell'hotel e ti mandiamo il prezzo su WhatsApp.", base: "la nostra base",
      pax: "Persone", car: "Auto", carS: "fino a 3", van: "Minivan", vanS: "fino a 8", more: "Più di 8 persone? Scrivici su WhatsApp.",
      date: "Data", tA: "Ora di atterraggio", tD: "Ora di partenza dall'hotel", fl: "Numero del volo (facoltativo)", name: "Il tuo nome",
      price: "Il tuo prezzo", ask: "su WhatsApp", per: "ad auto, solo andata", btn: "Prenota su WhatsApp",
      note: "Invierai questi dati su WhatsApp. Di solito confermiamo entro 2 ore.",
      hi: "Ciao Meko! 👋 Vorrei prenotare un taxi:", fN: "Volo", pN: "Persone", nN: "Nome", prN: "Prezzo", pay: "pagamento il giorno stesso",
      ref: "Rif", sent: "Inviato da mantaalam.com", loc: "it-IT", req: "Compila questo campo.", count: " hotel" },
    pl: { h: "Zarezerwuj taksówkę", sub: "Stała cena za auto, w jedną stronę, z opłatą lotniskową. Bez przedpłaty, płatność w dniu przejazdu.",
      arr: "Przylot", arrS: "lotnisko → hotel", dep: "Wylot", depS: "hotel → lotnisko",
      air: "Lotnisko", rmf: "Marsa Alam (RMF)", hrg: "Hurghada (HRG)", hotel: "Twój hotel", ph: "Wpisz nazwę hotelu…",
      none: "Nie ma go na liście? Zostaw nazwę hotelu, a podamy cenę na WhatsAppie.", base: "nasza baza",
      pax: "Osoby", car: "Auto", carS: "do 3", van: "Minivan", vanS: "do 8", more: "Więcej niż 8 osób? Napisz do nas na WhatsAppie.",
      date: "Data", tA: "Godzina lądowania", tD: "Godzina odbioru z hotelu", fl: "Numer lotu (opcjonalnie)", name: "Twoje imię",
      price: "Twoja cena", ask: "na WhatsAppie", per: "za auto, w jedną stronę", btn: "Rezerwuj przez WhatsApp",
      note: "Wyślesz te dane na WhatsAppie. Zwykle potwierdzamy w ciągu 2 godzin.",
      hi: "Cześć Meko! 👋 Chcę zarezerwować taksówkę:", fN: "Lot", pN: "Osoby", nN: "Imię", prN: "Cena", pay: "płatność w dniu przejazdu",
      ref: "Nr", sent: "Wysłano z mantaalam.com", loc: "pl-PL", req: "Wypełnij to pole.", count: " hoteli" },
    cs: { h: "Rezervujte taxi", sub: "Pevná cena za auto, jedním směrem, letištní poplatek v ceně. Bez zálohy, platba v den jízdy.",
      arr: "Přílet", arrS: "letiště → hotel", dep: "Odlet", depS: "hotel → letiště",
      air: "Letiště", rmf: "Marsa Alam (RMF)", hrg: "Hurghada (HRG)", hotel: "Váš hotel", ph: "Napište název hotelu…",
      none: "Není v seznamu? Nechte název hotelu a cenu vám pošleme přes WhatsApp.", base: "naše základna",
      pax: "Osoby", car: "Auto", carS: "do 3", van: "Minivan", vanS: "do 8", more: "Více než 8 osob? Napište nám přes WhatsApp.",
      date: "Datum", tA: "Čas přistání", tD: "Čas vyzvednutí v hotelu", fl: "Číslo letu (nepovinné)", name: "Vaše jméno",
      price: "Vaše cena", ask: "přes WhatsApp", per: "za auto, jedním směrem", btn: "Rezervovat přes WhatsApp",
      note: "Údaje odešlete přes WhatsApp. Obvykle potvrdíme do 2 hodin.",
      hi: "Ahoj Meko! 👋 Chci si rezervovat taxi:", fN: "Let", pN: "Osoby", nN: "Jméno", prN: "Cena", pay: "platba v den jízdy",
      ref: "Č.", sent: "Odesláno z mantaalam.com", loc: "cs-CZ", req: "Vyplňte prosím toto pole.", count: " hotelů" }
  };
  var L = T[document.documentElement.lang] || T.en;
  var box = document.getElementById("taxiBook");
  if (!box) return;

  var css = ".tb{background:var(--sand,#F4EBDC);border-radius:18px;padding:clamp(16px,3vw,26px);margin:18px 0 26px;scroll-margin-top:90px}" +
    ".tb h2{margin:0 0 4px}.tb-sub{margin:0 0 16px;color:var(--muted,#56687A);font-size:.95rem}" +
    ".tb-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 14px}.tb-w{grid-column:1/-1}" +
    ".tb-f{display:flex;flex-direction:column;gap:5px;font-size:.85rem;font-weight:700;color:var(--navy,#0C2C42)}" +
    ".tb-f input,.tb-f select{font:500 16px var(--sans,system-ui);padding:11px 12px;border:1px solid #D6CBB6;border-radius:10px;background:#fff;color:var(--ink,#17242F);width:100%}" +
    ".tb-f input:focus,.tb-f select:focus{outline:2px solid var(--ocean,#14628C);outline-offset:1px}" +
    ".tb-seg{display:grid;grid-template-columns:1fr 1fr;gap:8px}.tb-seg label{cursor:pointer}.tb-seg input{position:absolute;opacity:0;pointer-events:none}" +
    ".tb-seg span{display:block;border:1px solid #D6CBB6;background:#fff;border-radius:12px;padding:10px 12px;font-weight:700;color:var(--navy,#0C2C42);line-height:1.25}" +
    ".tb-seg small{display:block;font-weight:500;color:var(--muted,#56687A);font-size:.78rem;margin-top:2px}" +
    ".tb-seg input:checked+span{border-color:var(--navy,#0C2C42);background:var(--navy,#0C2C42);color:#fff}.tb-seg input:checked+span small{color:#CFE3EE}" +
    ".tb-seg input:focus-visible+span{outline:2px solid var(--ocean,#14628C);outline-offset:2px}" +
    ".tb-cb{position:relative}.tb-list{position:absolute;z-index:30;left:0;right:0;top:100%;margin:4px 0 0;padding:4px;list-style:none;background:#fff;border:1px solid #D6CBB6;border-radius:12px;max-height:290px;overflow-y:auto;box-shadow:0 10px 30px rgba(12,44,66,.16)}" +
    ".tb-list li{display:flex;justify-content:space-between;gap:12px;padding:10px 10px;border-radius:8px;cursor:pointer;font:500 .95rem var(--sans,system-ui);color:var(--ink,#17242F)}" +
    ".tb-list li b{font-family:var(--serif,Georgia);color:var(--navy,#0C2C42);white-space:nowrap}.tb-list li em{font-style:normal;color:var(--coral,#E9705E);font-size:.78rem;margin-inline-start:6px}" +
    ".tb-list li[aria-selected=true],.tb-list li:hover{background:#EEF5F8}.tb-list .tb-none{cursor:default;color:var(--muted,#56687A);font-size:.85rem}" +
    ".tb-cnt{font-weight:500;color:var(--muted,#56687A);font-size:.78rem}" +
    ".tb-px{display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:center}.tb-px input{width:84px;text-align:center}" +
    ".tb-veh{font:700 .9rem var(--sans,system-ui);color:var(--navy,#0C2C42)}.tb-veh small{display:block;font-weight:500;color:var(--muted,#56687A)}" +
    ".tb-tot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 18px;margin-top:16px;padding:14px 16px;background:#fff;border-radius:14px;border:1px solid #E2D9C8}" +
    ".tb-tot .tb-pl{font-size:.8rem;color:var(--muted,#56687A);font-weight:700}.tb-tot .tb-pv{display:block;font:700 2rem/1.05 var(--serif,Georgia);color:var(--navy,#0C2C42)}" +
    ".tb-tot .tb-pr{display:block;font-size:.8rem;color:var(--muted,#56687A)}.tb-tot .btn{flex:none}" +
    ".tb-note{margin:10px 0 0;font-size:.85rem;color:var(--muted,#56687A)}.tb-err{color:#B42318;font-size:.8rem;font-weight:600}" +
    "@media(max-width:600px){.tb-g{grid-template-columns:minmax(0,1fr)}.tb-tot{flex-direction:column;align-items:stretch}.tb-tot .btn{justify-content:center}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function norm(s) { s = String(s).toLowerCase(); try { s = s.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (e) {} return s.replace(/[^a-z0-9]+/g, " ").trim(); }

  box.className = "tb";
  box.innerHTML =
    '<h2>' + esc(L.h) + '</h2><p class="tb-sub">' + esc(L.sub) + '</p>' +
    '<form id="tbForm" novalidate><div class="tb-g">' +
    '<div class="tb-w tb-seg" role="radiogroup">' +
      '<label><input type="radio" name="tbDir" value="a" checked><span>✈️ ' + esc(L.arr) + '<small>' + esc(L.arrS) + '</small></span></label>' +
      '<label><input type="radio" name="tbDir" value="d"><span>🏨 ' + esc(L.dep) + '<small>' + esc(L.depS) + '</small></span></label></div>' +
    '<div class="tb-f tb-w tb-cb"><label for="tbHotel">' + esc(L.hotel) + ' <span class="tb-cnt">(' + H.length + esc(L.count) + ')</span></label>' +
      '<input id="tbHotel" type="search" autocomplete="off" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="tbList" placeholder="' + esc(L.ph) + '">' +
      '<ul class="tb-list" id="tbList" role="listbox" hidden></ul></div>' +
    '<label class="tb-f"><span>' + esc(L.air) + '</span><select id="tbAir"><option value="r">' + esc(L.rmf) + '</option><option value="h">' + esc(L.hrg) + '</option></select></label>' +
    '<div class="tb-f"><label for="tbPax">' + esc(L.pax) + '</label><div class="tb-px"><input id="tbPax" type="number" min="1" max="8" value="2" inputmode="numeric"><div class="tb-veh" id="tbVeh"></div></div></div>' +
    '<label class="tb-f"><span>' + esc(L.date) + '</span><input id="tbDate" type="date"></label>' +
    '<label class="tb-f"><span id="tbTimeL">' + esc(L.tA) + '</span><input id="tbTime" type="time"></label>' +
    '<label class="tb-f"><span>' + esc(L.name) + '</span><input id="tbName" autocomplete="name" maxlength="60"></label>' +
    '<label class="tb-f"><span>' + esc(L.fl) + '</span><input id="tbFlight" maxlength="12" autocomplete="off" placeholder="SM 2203"></label>' +
    '</div><div class="tb-tot"><div><span class="tb-pl">' + esc(L.price) + '</span><span class="tb-pv" id="tbPrice">–</span><span class="tb-pr" id="tbRoute"></span></div>' +
    '<button class="btn btn-wa" type="submit"><svg aria-hidden="true"><use href="#i-wa"/></svg><span>' + esc(L.btn) + '</span></button></div>' +
    '<p class="tb-note">' + esc(L.note) + '</p><p class="tb-err" id="tbErr" hidden></p></form>';

  function $(id) { return document.getElementById(id); }
  var form = $("tbForm"), air = $("tbAir"), pax = $("tbPax"), hin = $("tbHotel"), list = $("tbList"), veh = $("tbVeh"),
      price = $("tbPrice"), route = $("tbRoute"), dt = $("tbDate"), tl = $("tbTimeL"), err = $("tbErr");
  var chosen = null, active = -1, shown = [];
  try { var qa = new URLSearchParams(location.search).get("air"); if (qa === "r" || qa === "h") air.value = qa; } catch (e) {}
  try { var t = new Date(); t.setMinutes(t.getMinutes() - t.getTimezoneOffset()); dt.min = t.toISOString().slice(0, 10); } catch (e) {}

  function dir() { return form.querySelector('input[name="tbDir"]:checked').value; }
  function isVan() { return (+pax.value || 1) > 3; }
  function cost(h) { if (!h) return null; var i = air.value === "r" ? (isVan() ? 2 : 1) : (isVan() ? 4 : 3); return h[i]; }
  function eur(v) { return "€" + v; }

  function update() {
    var n = Math.max(1, Math.min(8, Math.round(+pax.value || 1)));
    veh.innerHTML = isVan() ? esc(L.van) + "<small>" + esc(L.vanS) + "</small>" : esc(L.car) + "<small>" + esc(L.carS) + "</small>";
    if (+pax.value > 8) veh.innerHTML = '<small class="tb-err">' + esc(L.more) + "</small>";
    tl.textContent = dir() === "a" ? L.tA : L.tD;
    var p = cost(chosen), ap = air.value === "r" ? L.rmf : L.hrg, ht = chosen ? chosen[0] : (hin.value.trim() || L.hotel);
    price.textContent = p ? eur(p) : (hin.value.trim() ? L.ask : "–");
    route.textContent = (dir() === "a" ? ap + " → " + ht : ht + " → " + ap) + (p ? " · " + L.per : "");
    if (!list.hidden) render();
  }

  function render() {
    var q = norm(hin.value), out = [];
    for (var i = 0; i < H.length; i++) { if (!q || norm(H[i][0]).indexOf(q) > -1) out.push(H[i]); }
    shown = out; if (active >= out.length) active = out.length - 1;
    list.innerHTML = out.length ? out.map(function (h, i) {
      var p = cost(h);
      return '<li role="option" id="tbo' + i + '" data-i="' + i + '" aria-selected="' + (i === active) + '"><span>' + esc(h[0]) +
        (i === 0 && h === H[0] ? "<em>" + esc(L.base) + "</em>" : "") + "</span><b>" + (p ? eur(p) : esc(L.ask)) + "</b></li>";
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
  [air, pax].forEach(function (el) { el.addEventListener("input", update); el.addEventListener("change", update); });
  form.addEventListener("change", function (e) { if (e.target.name === "tbDir") update(); });

  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("[data-air]") : null;
    if (!a) return; e.preventDefault(); air.value = a.getAttribute("data-air"); update();
    box.scrollIntoView({ behavior: "smooth", block: "start" }); setTimeout(function () { hin.focus(); }, 400);
  });

  function fmt(s) { var p = s.split("-"); if (p.length !== 3) return s; try { return new Intl.DateTimeFormat(L.loc, { weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(new Date(+p[0], +p[1] - 1, +p[2])); } catch (e) { return p[2] + "." + p[1] + "." + p[0]; } }
  function ref(s) { var a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", r = ""; for (var i = 0; i < 3; i++) r += a.charAt(Math.floor(Math.random() * a.length)); var p = s.split("-"); return "TX-" + (p.length === 3 ? p[2] + p[1] : "") + "-" + r; }

  form.addEventListener("submit", function (e) {
    e.preventDefault(); err.hidden = true;
    var need = [hin, dt, $("tbTime"), $("tbName")];
    for (var i = 0; i < need.length; i++) if (!need[i].value.trim()) { err.textContent = L.req; err.hidden = false; need[i].focus(); return; }
    if (+pax.value > 8 || +pax.value < 1) { pax.focus(); return; }
    var ap = air.value === "r" ? L.rmf : L.hrg, ht = hin.value.trim(), p = cost(chosen), fl = $("tbFlight").value.trim();
    var m = L.hi + "\n\n🚕 *" + (dir() === "a" ? ap + " → " + ht : ht + " → " + ap) + "*\n" +
      "👤 " + L.nN + ": " + $("tbName").value.trim() + "\n📅 " + fmt(dt.value) + " · 🕐 " + $("tbTime").value + (dir() === "a" ? " (" + L.tA + ")" : " (" + L.tD + ")") +
      (fl ? "\n✈️ " + L.fN + ": " + fl : "") + "\n👥 " + L.pN + ": " + pax.value + " · " + (isVan() ? L.van : L.car) +
      "\n\n💶 *" + L.prN + ": " + (p ? eur(p) : L.ask) + "*" + (p ? " (" + L.per + ", " + L.pay + ")" : "") +
      "\n\n" + L.ref + ": " + ref(dt.value) + "\n_" + L.sent + "_";
    var url = "https://wa.me/" + WA + "?text=" + encodeURIComponent(m);
    var w = window.open(url, "_blank"); if (w) { w.opener = null; } else { location.href = url; }
  });

  update();
})();
