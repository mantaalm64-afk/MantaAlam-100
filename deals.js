/* MantaAlam last-minute deals.
   Reads deals.txt (edited by Meko). Shows a header button with the number of
   real, upcoming deals; hidden when there are none. Booking goes to WhatsApp. */
(function () {
  "use strict";
  var hdr = document.querySelector("header .hdr");
  if (!hdr || !window.fetch) return;

  var TRIPS = ["snorkel", "luxor", "luxor-private", "cairo-plane", "cairo-road", "aswan", "hurghada", "quseir", "luli", "fishing"];
  var PRICE = [65, 110, 160, 280, 160, 120, 65, 15, 65, 90];
  var L = {
    en: { loc: "en-GB", btn: "Last-minute deals", t: "Last-minute deals", sub: "Real free seats on the next departures. Price per adult, hotel pickup included.", seats: "{n} seats left", seat: "1 seat left", today: "Today", tom: "Tomorrow", book: "Book on WhatsApp", hi: "Hi Meko! [DEAL]", hotel: "My hotel", ppl: "Adults / kids", close: "Close",
          n: ["Snorkel day (Marsa Igla, Sharm El Luli)", "Luxor – group tour", "Luxor – private tour", "Cairo and the Pyramids (by plane)", "Cairo and the Pyramids (by road)", "Aswan", "Hurghada city tour", "El Quseir", "Sharm El Luli & Qulaan", "Fishing trip"] },
    de: { loc: "de-DE", btn: "Last-Minute-Angebote", t: "Last-Minute-Angebote", sub: "Echte freie Plätze bei den nächsten Abfahrten. Preis pro Erwachsenem, Hotelabholung inklusive.", seats: "noch {n} Plätze", seat: "noch 1 Platz", today: "Heute", tom: "Morgen", book: "Per WhatsApp buchen", hi: "Hallo Meko! [DEAL]", hotel: "Mein Hotel", ppl: "Erwachsene / Kinder", close: "Schließen",
          n: ["Schnorcheltag (Marsa Igla, Sharm El Luli)", "Luxor – Gruppentour", "Luxor – Privattour", "Kairo und die Pyramiden (mit Flug)", "Kairo und die Pyramiden (mit dem Auto)", "Assuan", "Stadttour Hurghada", "El Quseir", "Sharm El Luli & Qulaan", "Angelausflug"] },
    it: { loc: "it-IT", btn: "Offerte last minute", t: "Offerte last minute", sub: "Posti liberi reali nelle prossime partenze. Prezzo per adulto, transfer dall'hotel incluso.", seats: "ancora {n} posti", seat: "ancora 1 posto", today: "Oggi", tom: "Domani", book: "Prenota su WhatsApp", hi: "Ciao Meko! [DEAL]", hotel: "Il mio hotel", ppl: "Adulti / bambini", close: "Chiudi",
          n: ["Giornata di snorkeling (Marsa Igla, Sharm El Luli)", "Luxor – tour di gruppo", "Luxor – tour privato", "Il Cairo e le Piramidi (in aereo)", "Il Cairo e le Piramidi (in auto)", "Assuan", "Tour di Hurghada", "El Quseir", "Sharm El Luli e Qulaan", "Giornata di pesca"] },
    pl: { loc: "pl-PL", btn: "Oferty last minute", t: "Oferty last minute", sub: "Prawdziwe wolne miejsca na najbliższe wyjazdy. Cena za osobę dorosłą, odbiór z hotelu w cenie.", seats: "wolne miejsca: {n}", seat: "1 wolne miejsce", today: "Dziś", tom: "Jutro", book: "Zarezerwuj na WhatsApp", hi: "Cześć Meko! [DEAL]", hotel: "Mój hotel", ppl: "Dorośli / dzieci", close: "Zamknij",
          n: ["Dzień snorkelingu (Marsa Igla, Sharm El Luli)", "Luksor – wycieczka grupowa", "Luksor – wycieczka prywatna", "Kair i piramidy (samolotem)", "Kair i piramidy (samochodem)", "Asuan", "Zwiedzanie Hurghady", "El Quseir", "Sharm El Luli i Qulaan", "Wędkowanie"] },
    cs: { loc: "cs-CZ", btn: "Last minute nabídky", t: "Last minute nabídky", sub: "Skutečná volná místa na nejbližší odjezdy. Cena za dospělého, vyzvednutí v hotelu v ceně.", seats: "volná místa: {n}", seat: "1 volné místo", today: "Dnes", tom: "Zítra", book: "Rezervovat na WhatsAppu", hi: "Ahoj Meko! [DEAL]", hotel: "Můj hotel", ppl: "Dospělí / děti", close: "Zavřít",
          n: ["Šnorchlovací den (Marsa Igla, Sharm El Luli)", "Luxor – skupinový výlet", "Luxor – soukromý výlet", "Káhira a pyramidy (letecky)", "Káhira a pyramidy (autem)", "Asuán", "Prohlídka Hurghady", "El Quseir", "Sharm El Luli a Qulaan", "Rybaření"] },
    fr: { loc: "fr-FR", btn: "Offres de dernière minute", t: "Offres de dernière minute", sub: "De vraies places libres sur les prochains départs. Prix par adulte, prise en charge à l'hôtel incluse.", seats: "{n} places restantes", seat: "1 place restante", today: "Aujourd'hui", tom: "Demain", book: "Réserver sur WhatsApp", hi: "Bonjour Meko ! [DEAL]", hotel: "Mon hôtel", ppl: "Adultes / enfants", close: "Fermer",
          n: ["Journée snorkeling (Marsa Igla, Sharm El Luli)", "Louxor – visite en groupe", "Louxor – visite privée", "Le Caire et les pyramides (en avion)", "Le Caire et les pyramides (par la route)", "Assouan", "Visite de Hurghada", "El Quseir", "Sharm El Luli & Qulaan", "Sortie pêche"] },
    nl: { loc: "nl-NL", btn: "Last-minute aanbiedingen", t: "Last-minute aanbiedingen", sub: "Echte vrije plekken op de volgende vertrekken. Prijs per volwassene, ophalen bij je hotel inbegrepen.", seats: "nog {n} plekken", seat: "nog 1 plek", today: "Vandaag", tom: "Morgen", book: "Boek via WhatsApp", hi: "Hoi Meko! [DEAL]", hotel: "Mijn hotel", ppl: "Volwassenen / kinderen", close: "Sluiten",
          n: ["Snorkeldag (Marsa Igla, Sharm El Luli)", "Luxor – groepstour", "Luxor – privétour", "Caïro en de piramides (met het vliegtuig)", "Caïro en de piramides (over de weg)", "Aswan", "Stadstour Hurghada", "El Quseir", "Sharm El Luli & Qulaan", "Visuitstap"] }
  };
  var S = L[document.documentElement.lang] || L.en;

  function cairoToday() {
    try { return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo" }).format(new Date()); }
    catch (e) { return new Date().toISOString().slice(0, 10); }
  }
  function addDays(iso, n) { var d = new Date(iso + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function parse(txt, today) {
    var out = [], last = addDays(today, 14);
    txt.split(/\r?\n/).forEach(function (line) {
      line = line.replace(/#.*/, "").trim();
      if (!line) return;
      var p = line.split(/\s+/);
      var date = p[0], t = TRIPS.indexOf((p[1] || "").toLowerCase()), off = parseInt(p[2], 10), seats = parseInt(p[3], 10);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || t < 0 || !(off >= 1 && off <= 50) || !(seats >= 1)) return;
      if (date < today || date > last) return;
      out.push({ date: date, t: t, off: off, seats: seats, price: Math.round(PRICE[t] * (100 - off) / 100) });
    });
    out.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : a.t - b.t; });
    return out;
  }

  var css = ".dl-btn{display:inline-flex;align-items:center;gap:7px;padding:7px 8px 7px 12px;border-radius:999px;border:1px solid #E9C98F;background:#FBF1DE;color:#8A4B12;font:700 .88rem/1 var(--sans,system-ui);cursor:pointer;white-space:nowrap;margin-left:auto}" +
    ".hnav+.dl-btn,.hnav~.dl-btn{margin-left:0}.dl-btn:hover{background:#F7E6C6}" +
    ".dl-dot{width:8px;height:8px;border-radius:50%;background:#C77A1E;animation:dlp 1.6s ease-in-out infinite}" +
    ".dl-n{background:#8A4B12;color:#fff;border-radius:999px;min-width:22px;height:22px;display:inline-flex;align-items:center;justify-content:center;font-size:.8rem;padding:0 6px}" +
    "@keyframes dlp{50%{opacity:.35}}@media(prefers-reduced-motion:reduce){.dl-dot{animation:none}}" +
    "@media(max-width:899px){.dl-lab{display:none}.dl-btn{padding:6px 6px 6px 9px;gap:5px}.dl-btn::before{content:'%';font-weight:800}.dl-dot{display:none}}" +
    ".dl-ov{position:fixed;inset:0;z-index:1000;background:rgba(12,44,66,.62);display:flex;align-items:flex-end;justify-content:center}" +
    "@media(min-width:640px){.dl-ov{align-items:center}}" +
    ".dl-box{background:#fff;color:var(--ink,#17242F);width:100%;max-width:520px;max-height:88vh;overflow:auto;border-radius:18px 18px 0 0;padding:22px 18px 18px}" +
    "@media(min-width:640px){.dl-box{border-radius:18px;padding:26px}}" +
    ".dl-hd{display:flex;align-items:flex-start;gap:12px}.dl-hd h2{margin:0;font-size:1.35rem;flex:1}" +
    ".dl-x{border:0;background:#F4EBDC;width:36px;height:36px;border-radius:50%;font-size:1.3rem;line-height:1;cursor:pointer;color:var(--ink,#17242F)}" +
    ".dl-sub{color:var(--muted,#56687A);font-size:.92rem;margin:6px 0 14px}" +
    ".dl-it{border:1px solid var(--line,#E2D9C8);border-radius:14px;padding:14px;margin-top:10px}" +
    ".dl-top{display:flex;justify-content:space-between;gap:10px;align-items:baseline}.dl-tn{font-weight:700}" +
    ".dl-off{background:#B4532A;color:#fff;border-radius:8px;padding:3px 7px;font-weight:700;font-size:.82rem;white-space:nowrap}" +
    ".dl-meta{color:var(--muted,#56687A);font-size:.9rem;margin:5px 0 10px}.dl-meta b{color:#B4532A}" +
    ".dl-row{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}" +
    ".dl-pr s{color:var(--muted,#56687A);margin-right:6px}.dl-pr b{font-size:1.25rem;color:var(--navy,#0C2C42)}" +
    ".dl-wa{display:inline-flex;align-items:center;gap:6px;background:var(--wa,#15803D);color:#fff;text-decoration:none;font-weight:700;padding:10px 14px;border-radius:10px;font-size:.92rem}";

  function render(deals, today) {
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var b = document.createElement("button");
    b.type = "button"; b.className = "dl-btn";
    b.setAttribute("aria-label", S.btn + ": " + deals.length);
    b.innerHTML = '<span class="dl-dot" aria-hidden="true"></span><span class="dl-lab">' + esc(S.btn) + '</span><span class="dl-n">' + deals.length + "</span>";
    var anchor = hdr.querySelector(".hnav");
    if (anchor) anchor.parentNode.insertBefore(b, anchor.nextSibling);
    else hdr.insertBefore(b, hdr.querySelector(".lang") || hdr.lastChild);

    var tom = addDays(today, 1), fmt;
    try { fmt = new Intl.DateTimeFormat(S.loc, { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }); } catch (e) { fmt = null; }
    function day(iso) {
      var f = fmt ? fmt.format(new Date(iso + "T12:00:00Z")) : iso;
      return iso === today ? S.today + " · " + f : iso === tom ? S.tom + " · " + f : f;
    }
    function open() {
      var ov = document.createElement("div");
      ov.className = "dl-ov";
      var h = '<div class="dl-box" role="dialog" aria-modal="true" aria-labelledby="dlT"><div class="dl-hd"><h2 id="dlT">' + esc(S.t) + '</h2><button type="button" class="dl-x" aria-label="' + esc(S.close) + '">×</button></div><p class="dl-sub">' + esc(S.sub) + "</p>";
      deals.forEach(function (d) {
        var name = S.n[d.t], when = day(d.date);
        var msg = S.hi + " " + name + " – " + when + " – −" + d.off + "% (€" + d.price + ")\n" + S.hotel + ": \n" + S.ppl + ": ";
        h += '<div class="dl-it"><div class="dl-top"><span class="dl-tn">' + esc(name) + '</span><span class="dl-off">−' + d.off + '%</span></div>' +
          '<div class="dl-meta">' + esc(when) + " · <b>" + esc(d.seats === 1 ? S.seat : S.seats.replace("{n}", d.seats)) + "</b></div>" +
          '<div class="dl-row"><span class="dl-pr"><s>€' + PRICE[d.t] + "</s><b>€" + d.price + '</b></span><a class="dl-wa" target="_blank" rel="noopener" href="https://wa.me/201141488101?text=' + encodeURIComponent(msg) + '">' + esc(S.book) + "</a></div></div>";
      });
      ov.innerHTML = h + "</div>";
      function close() { ov.remove(); document.removeEventListener("keydown", key); b.focus(); }
      function key(e) { if (e.key === "Escape") close(); }
      ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
      ov.querySelector(".dl-x").onclick = close;
      document.addEventListener("keydown", key);
      document.body.appendChild(ov);
      ov.querySelector(".dl-x").focus();
    }
    b.onclick = open;
    if (/[?&]deals\b/.test(location.search)) open();
  }

  var today = cairoToday();
  fetch("deals.txt?v=" + Math.floor(Date.now() / 300000), { cache: "no-store" })
    .then(function (r) { return r.ok ? r.text() : ""; })
    .then(function (txt) { var d = parse(txt, today); if (d.length) render(d, today); })
    .catch(function () {});
})();
