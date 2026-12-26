/* MantaAlam last-minute deals.
   Reads deals.txt (edited by Meko). Shows a card at the bottom of the screen with the
   real, upcoming deals (closed card -> small % button); nothing when there are none.
   Booking goes to WhatsApp. */
(function () {
  "use strict";
  if (!window.fetch) return;

  var TRIPS = ["snorkel", "luxor", "luxor-private", "cairo-plane", "cairo-road", "aswan", "hurghada", "quseir", "luli", "fishing", "dolphin"];
  var PRICE = [65, 110, 160, 280, 160, 120, 65, 15, 65, 90, 75];
  var L = {
    en: { tm: "Up to {p}% off {n} trips leaving soon.", t1: "{p}% off 1 trip leaving soon.", see: "See the deals →", loc: "en-GB", btn: "Last-minute deals", t: "Last-minute deals", sub: "Real free seats on the next departures. Price per adult, hotel pickup included.", seats: "{n} seats left", seat: "1 seat left", today: "Today", tom: "Tomorrow", book: "Book on WhatsApp", hi: "Hi Meko! [DEAL]", hotel: "My hotel", ppl: "Adults / kids", close: "Close",
          n: ["Snorkel day (Marsa Igla, Sharm El Luli)", "Luxor – group tour", "Luxor – private tour", "Cairo and the Pyramids (by plane)", "Cairo and the Pyramids (by road)", "Aswan", "Hurghada city tour", "El Quseir", "Sharm El Luli & Qulaan", "Fishing trip", "Dolphin trip by speedboat"] },
    de: { tm: "Bis zu {p}% Rabatt auf {n} Ausflüge in den nächsten Tagen.", t1: "{p}% Rabatt auf 1 Ausflug in den nächsten Tagen.", see: "Angebote ansehen →", loc: "de-DE", btn: "Last-Minute-Angebote", t: "Last-Minute-Angebote", sub: "Echte freie Plätze bei den nächsten Abfahrten. Preis pro Erwachsenem, Hotelabholung inklusive.", seats: "noch {n} Plätze", seat: "noch 1 Platz", today: "Heute", tom: "Morgen", book: "Per WhatsApp buchen", hi: "Hallo Meko! [DEAL]", hotel: "Mein Hotel", ppl: "Erwachsene / Kinder", close: "Schließen",
          n: ["Schnorcheltag (Marsa Igla, Sharm El Luli)", "Luxor – Gruppentour", "Luxor – Privattour", "Kairo und die Pyramiden (mit Flug)", "Kairo und die Pyramiden (mit dem Auto)", "Assuan", "Stadttour Hurghada", "El Quseir", "Sharm El Luli & Qulaan", "Angelausflug", "Delfin-Ausflug mit dem Speedboot"] },
    it: { tm: "Fino al {p}% di sconto su {n} escursioni in partenza a breve.", t1: "{p}% di sconto su 1 escursione in partenza a breve.", see: "Vedi le offerte →", loc: "it-IT", btn: "Offerte last minute", t: "Offerte last minute", sub: "Posti liberi reali nelle prossime partenze. Prezzo per adulto, transfer dall'hotel incluso.", seats: "ancora {n} posti", seat: "ancora 1 posto", today: "Oggi", tom: "Domani", book: "Prenota su WhatsApp", hi: "Ciao Meko! [DEAL]", hotel: "Il mio hotel", ppl: "Adulti / bambini", close: "Chiudi",
          n: ["Giornata di snorkeling (Marsa Igla, Sharm El Luli)", "Luxor – tour di gruppo", "Luxor – tour privato", "Il Cairo e le Piramidi (in aereo)", "Il Cairo e le Piramidi (in auto)", "Assuan", "Tour di Hurghada", "El Quseir", "Sharm El Luli e Qulaan", "Giornata di pesca", "Escursione delfini in motoscafo"] },
    pl: { tm: "Do {p}% taniej na {n} wycieczki w najbliższych dniach.", t1: "{p}% taniej na 1 wycieczkę w najbliższych dniach.", see: "Zobacz oferty →", loc: "pl-PL", btn: "Oferty last minute", t: "Oferty last minute", sub: "Prawdziwe wolne miejsca na najbliższe wyjazdy. Cena za osobę dorosłą, odbiór z hotelu w cenie.", seats: "wolne miejsca: {n}", seat: "1 wolne miejsce", today: "Dziś", tom: "Jutro", book: "Zarezerwuj na WhatsApp", hi: "Cześć Meko! [DEAL]", hotel: "Mój hotel", ppl: "Dorośli / dzieci", close: "Zamknij",
          n: ["Dzień snorkelingu (Marsa Igla, Sharm El Luli)", "Luksor – wycieczka grupowa", "Luksor – wycieczka prywatna", "Kair i piramidy (samolotem)", "Kair i piramidy (samochodem)", "Asuan", "Zwiedzanie Hurghady", "El Quseir", "Sharm El Luli i Qulaan", "Wędkowanie", "Delfiny: wycieczka motorówką"] },
    cs: { tm: "Až {p}% sleva na {n} výlety v nejbližších dnech.", t1: "{p}% sleva na 1 výlet v nejbližších dnech.", see: "Zobrazit nabídky →", loc: "cs-CZ", btn: "Last minute nabídky", t: "Last minute nabídky", sub: "Skutečná volná místa na nejbližší odjezdy. Cena za dospělého, vyzvednutí v hotelu v ceně.", seats: "volná místa: {n}", seat: "1 volné místo", today: "Dnes", tom: "Zítra", book: "Rezervovat na WhatsAppu", hi: "Ahoj Meko! [DEAL]", hotel: "Můj hotel", ppl: "Dospělí / děti", close: "Zavřít",
          n: ["Šnorchlovací den (Marsa Igla, Sharm El Luli)", "Luxor – skupinový výlet", "Luxor – soukromý výlet", "Káhira a pyramidy (letecky)", "Káhira a pyramidy (autem)", "Asuán", "Prohlídka Hurghady", "El Quseir", "Sharm El Luli a Qulaan", "Rybaření", "Výlet za delfíny rychlým člunem"] },
    fr: { tm: "Jusqu'à {p}% de réduction sur {n} excursions au départ bientôt.", t1: "{p}% de réduction sur 1 excursion au départ bientôt.", see: "Voir les offres →", loc: "fr-FR", btn: "Offres de dernière minute", t: "Offres de dernière minute", sub: "De vraies places libres sur les prochains départs. Prix par adulte, prise en charge à l'hôtel incluse.", seats: "{n} places restantes", seat: "1 place restante", today: "Aujourd'hui", tom: "Demain", book: "Réserver sur WhatsApp", hi: "Bonjour Meko ! [DEAL]", hotel: "Mon hôtel", ppl: "Adultes / enfants", close: "Fermer",
          n: ["Journée snorkeling (Marsa Igla, Sharm El Luli)", "Louxor – visite en groupe", "Louxor – visite privée", "Le Caire et les pyramides (en avion)", "Le Caire et les pyramides (par la route)", "Assouan", "Visite de Hurghada", "El Quseir", "Sharm El Luli & Qulaan", "Sortie pêche", "Sortie dauphins en speedboat"] },
    nl: { tm: "Tot {p}% korting op {n} uitstapjes die binnenkort vertrekken.", t1: "{p}% korting op 1 uitstapje dat binnenkort vertrekt.", see: "Bekijk de deals →", loc: "nl-NL", btn: "Last-minute aanbiedingen", t: "Last-minute aanbiedingen", sub: "Echte vrije plekken op de volgende vertrekken. Prijs per volwassene, ophalen bij je hotel inbegrepen.", seats: "nog {n} plekken", seat: "nog 1 plek", today: "Vandaag", tom: "Morgen", book: "Boek via WhatsApp", hi: "Hoi Meko! [DEAL]", hotel: "Mijn hotel", ppl: "Volwassenen / kinderen", close: "Sluiten",
          n: ["Snorkeldag (Marsa Igla, Sharm El Luli)", "Luxor – groepstour", "Luxor – privétour", "Caïro en de piramides (met het vliegtuig)", "Caïro en de piramides (over de weg)", "Aswan", "Stadstour Hurghada", "El Quseir", "Sharm El Luli & Qulaan", "Visuitstap", "Dolfijnentrip per speedboot"] },
    ru: { tm: "Скидки до {p}% на ближайшие экскурсии ({n}).", t1: "Скидка {p}% на ближайшую экскурсию.", see: "Смотреть предложения →", loc: "ru-RU", btn: "Горящие предложения", t: "Горящие предложения", sub: "Реальные свободные места на ближайшие выезды. Цена за взрослого, трансфер из отеля включён.", seats: "свободных мест: {n}", seat: "осталось 1 место", today: "Сегодня", tom: "Завтра", book: "Забронировать в WhatsApp", hi: "Здравствуйте, Меко! [DEAL]", hotel: "Мой отель", ppl: "Взрослые / дети", close: "Закрыть",
          n: ["Снорклинг (Марса-Игла, Шарм-эль-Лули)", "Луксор — группа", "Луксор — индивидуально", "Каир и пирамиды (на самолёте)", "Каир и пирамиды (на машине)", "Асуан", "Обзорная экскурсия по Хургаде", "Эль-Кусейр", "Шарм-эль-Лули и Кулаан", "Морская рыбалка", "К дельфинам на скоростном катере"] },
    ro: { tm: "Până la {p}% reducere la {n} excursii care pleacă în curând.", t1: "{p}% reducere la o excursie care pleacă în curând.", see: "Vezi ofertele →", loc: "ro-RO", btn: "Oferte last minute", t: "Oferte last minute", sub: "Locuri chiar libere la următoarele plecări. Preț de adult, preluarea de la hotel inclusă.", seats: "{n} locuri libere", seat: "un singur loc liber", today: "Azi", tom: "Mâine", book: "Rezervă pe WhatsApp", hi: "Bună, Meko! [DEAL]", hotel: "Hotelul meu", ppl: "Adulți / copii", close: "Închide",
          n: ["Zi de snorkeling (Marsa Igla, Sharm El Luli)", "Luxor – excursie în grup", "Luxor – excursie privată", "Cairo și piramidele (cu avionul)", "Cairo și piramidele (cu mașina)", "Aswan", "Tur al orașului Hurghada", "El Quseir", "Sharm El Luli și Qulaan", "Ieșire la pescuit", "Excursie la delfini cu barca rapidă"] },
    uk: { tm: "Знижки до {p}% на найближчі екскурсії ({n}).", t1: "Знижка {p}% на найближчу екскурсію.", see: "Переглянути пропозиції →", loc: "uk-UA", btn: "Гарячі пропозиції", t: "Гарячі пропозиції", sub: "Справжні вільні місця на найближчі виїзди. Ціна за дорослого, трансфер із готелю включено.", seats: "вільних місць: {n}", seat: "залишилося 1 місце", today: "Сьогодні", tom: "Завтра", book: "Забронювати у WhatsApp", hi: "Вітаю, Меко! [DEAL]", hotel: "Мій готель", ppl: "Дорослі / діти", close: "Закрити",
          n: ["Снорклінг (Марса-Ігла, Шарм-ель-Лулі)", "Луксор — група", "Луксор — індивідуально", "Каїр і піраміди (літаком)", "Каїр і піраміди (автомобілем)", "Асуан", "Оглядова екскурсія Хургадою", "Ель-Кусейр", "Шарм-ель-Лулі та Кулаан", "Морська риболовля", "До дельфінів на швидкісному катері"] }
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

  var css = ".dl-card{position:fixed;right:20px;bottom:20px;z-index:62;width:360px;max-width:calc(100% - 40px);background:#0F3A55;color:#fff;border-radius:16px;padding:14px 40px 14px 14px;display:flex;gap:12px;align-items:flex-start;" +
    "box-shadow:0 14px 34px rgba(12,44,66,.35);border:1px solid rgba(255,255,255,.12);transform:translateY(140%);opacity:0;transition:transform .5s cubic-bezier(.2,1.2,.4,1),opacity .4s}" +
    ".dl-card.on{transform:none;opacity:1}" +
    ".dl-ic{flex:none;width:46px;height:46px;border-radius:12px;background:#1E9E93;color:#fff;font:800 1.45rem/46px system-ui;text-align:center}" +
    ".dl-tx{min-width:0}.dl-tt{font-weight:800;font-size:1.02rem;margin:1px 0 2px}.dl-ds{font-size:.88rem;line-height:1.35;color:#D5E4EE;margin:0}" +
    ".dl-see{display:inline-block;margin-top:7px;background:none;border:0;padding:0;color:#7FE0D6;font-weight:700;font-size:.92rem;font-family:inherit;cursor:pointer}" +
    ".dl-see:hover{text-decoration:underline}" +
    ".dl-cx{position:absolute;top:6px;right:6px;width:30px;height:30px;border:0;border-radius:50%;background:transparent;color:#B9CCDA;font-size:1.25rem;line-height:1;cursor:pointer}" +
    ".dl-cx:hover{background:rgba(255,255,255,.1);color:#fff}" +
    ".dl-mini{position:fixed;right:20px;bottom:20px;z-index:62;width:52px;height:52px;border-radius:50%;border:0;background:#1E9E93;color:#fff;font:800 1.35rem/1 system-ui;cursor:pointer;box-shadow:0 8px 22px rgba(12,44,66,.3);display:none}" +
    ".dl-mini b{position:absolute;top:-4px;right:-4px;min-width:22px;height:22px;border-radius:11px;background:#E9705E;font-size:.78rem;line-height:22px;padding:0 5px}" +
    "@media(max-width:899px){.dl-card{left:58px;right:10px;width:auto;max-width:none;bottom:calc(84px + env(safe-area-inset-bottom,0px));padding:12px 36px 12px 12px}" +
    ".dl-ic{width:40px;height:40px;font-size:1.25rem;line-height:40px}.dl-mini{right:12px;bottom:calc(84px + env(safe-area-inset-bottom,0px));width:46px;height:46px}}" +
    "@media(prefers-reduced-motion:reduce){.dl-card{transition:none}}" +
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
    var max = 0; deals.forEach(function (d) { if (d.off > max) max = d.off; });
    var card = document.createElement("div"), mini = document.createElement("button");
    card.className = "dl-card"; card.setAttribute("role", "region"); card.setAttribute("aria-label", S.t);
    card.innerHTML = '<div class="dl-ic" aria-hidden="true">%</div><div class="dl-tx"><p class="dl-tt">' + esc(S.t) + '</p><p class="dl-ds">' +
      esc((deals.length === 1 ? S.t1 : S.tm).replace("{p}", max).replace("{n}", deals.length)) + '</p><button type="button" class="dl-see">' + esc(S.see) + '</button></div>' +
      '<button type="button" class="dl-cx" aria-label="' + esc(S.close) + '">×</button>';
    mini.type = "button"; mini.className = "dl-mini"; mini.setAttribute("aria-label", S.t + ": " + deals.length);
    mini.innerHTML = '%<b>' + deals.length + "</b>";
    document.body.appendChild(card); document.body.appendChild(mini);
    var b = mini, shut = false;
    try { shut = sessionStorage.getItem("ma_deals_x") === "1"; } catch (e) {}
    function collapse() { card.classList.remove("on"); setTimeout(function () { card.style.display = "none"; mini.style.display = "block"; }, 350); }
    if (shut) { card.style.display = "none"; mini.style.display = "block"; }
    else setTimeout(function () { card.classList.add("on"); }, 2500);
    card.querySelector(".dl-cx").onclick = function () { try { sessionStorage.setItem("ma_deals_x", "1"); } catch (e) {} collapse(); };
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
    mini.onclick = open; card.querySelector(".dl-see").onclick = function () { b = card.querySelector(".dl-see"); open(); };
    if (/[?&]deals\b/.test(location.search)) open();
  }

  var today = cairoToday();
  fetch("deals.txt?v=" + Math.floor(Date.now() / 300000), { cache: "no-store" })
    .then(function (r) { return r.ok ? r.text() : ""; })
    .then(function (txt) { var d = parse(txt, today); if (d.length) render(d, today); })
    .catch(function () {});
})();
