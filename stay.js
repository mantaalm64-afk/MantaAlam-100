/* MantaAlam "before you go" offer (exit intent / unfinished booking).
   >>> Pick the offer here. "" = switched off (nothing shows on the live site).
       "pct5"  = 5% off any trip           code MA-STAY5
       "eur10" = 10 EUR off the booking    code MA-STAY10
       "video" = free underwater video     code MA-VIDEO
   Who sees it: only visitors who showed real interest (started the booking form,
   reached "Check your details", or read the page for a while) and then move to
   leave without sending. Once per visitor, never in the first seconds, never on
   top of another popup, never while someone is typing, never after they booked.
   The code goes into the WhatsApp message, so Meko sees "[STAY]" and the code.
   Test: add ?stay=pct5 (or eur10 / video) to any page; ?stay=pct5&now=1 opens it at once. */
(function () {
  "use strict";
  var OFFER = "eur10";

  var q = location.search, testOffer = (/[?&]stay=(pct5|eur10|video)\b/.exec(q) || [])[1], draft = /[?&]stay=draft\b/.test(q);
  var test = !!testOffer || draft, now = /[?&]now=1\b/.test(q);
  var offer = testOffer || OFFER;
  if (!offer && !draft) return;
  if (/privacy|impressum|legal|colofon|mentions|informacje|pravni|note-legali|404/.test(location.pathname)) return;

  var CODES = { pct5: "MA-STAY5", eur10: "MA-STAY10", video: "MA-VIDEO" };
  var CODE = CODES[offer] || "MA-STAY";
  var WA = "201141488101", DAY = 864e5;
  var K_SEEN = "ma_stay_seen", K_DONE = "ma_stay_done", K_CODE = "ma_stay_code";

  var L = {
    en: { k: "Before you go", hot: "Your booking isn't sent yet. Finish it now and keep this offer.", warm: "Planning your days in Marsa Alam? This one is just for you.",
          o: { pct5: ["5% off your trip", "Send your booking within 24 hours with this code and save 5% on any trip."],
               eur10: ["10 € off your booking", "Send your booking within 24 hours with this code and get 10 € off, any trip, any group size."],
               video: ["A free underwater video of your day", "Send your booking within 24 hours with this code and Meko films a short underwater video of your group, free."] },
          code: "Your code", copy: "Copy", copied: "Copied", claim: "Book with my code on WhatsApp", no: "No thanks",
          perks: "Max 15 guests · No prepayment · Free cancellation up to 24 h",
          hi: "Hi Meko! [STAY] I'd like to book with my code {c}.", trip: "Trip", date: "Date", hotel: "Hotel", name: "Name", ad: "Adults", kid: "Children",
          added: "Your code {c} is added to your WhatsApp message.", close: "Close", loc: "en-GB" },
    de: { k: "Bevor Sie gehen", hot: "Ihre Buchung ist noch nicht gesendet. Schließen Sie sie jetzt ab und sichern Sie sich dieses Angebot.", warm: "Sie planen Ihre Tage in Marsa Alam? Das hier ist nur für Sie.",
          o: { pct5: ["5 % Rabatt auf Ihren Ausflug", "Senden Sie Ihre Buchung innerhalb von 24 Stunden mit diesem Code und sparen Sie 5 % auf jeden Ausflug."],
               eur10: ["10 € Rabatt auf Ihre Buchung", "Senden Sie Ihre Buchung innerhalb von 24 Stunden mit diesem Code: 10 € Rabatt, jeder Ausflug, jede Gruppengröße."],
               video: ["Ein Unterwasservideo Ihres Tages, gratis", "Senden Sie Ihre Buchung innerhalb von 24 Stunden mit diesem Code, und Meko filmt ein kurzes Unterwasservideo Ihrer Gruppe, kostenlos."] },
          code: "Ihr Code", copy: "Kopieren", copied: "Kopiert", claim: "Mit Code per WhatsApp buchen", no: "Nein, danke",
          perks: "Max. 15 Gäste · Keine Vorauszahlung · Kostenlos stornieren bis 24 Std. vorher",
          hi: "Hallo Meko! [STAY] Ich möchte mit meinem Code {c} buchen.", trip: "Ausflug", date: "Datum", hotel: "Hotel", name: "Name", ad: "Erwachsene", kid: "Kinder",
          added: "Ihr Code {c} steht schon in Ihrer WhatsApp-Nachricht.", close: "Schließen", loc: "de-DE" },
    it: { k: "Prima di andare", hot: "La prenotazione non è ancora inviata. La completi ora e mantenga questa offerta.", warm: "Sta organizzando i giorni a Marsa Alam? Questa è solo per lei.",
          o: { pct5: ["5% di sconto sull'escursione", "Invii la prenotazione entro 24 ore con questo codice e risparmi il 5% su qualsiasi escursione."],
               eur10: ["10 € di sconto sulla prenotazione", "Invii la prenotazione entro 24 ore con questo codice: 10 € di sconto, qualsiasi escursione, qualsiasi gruppo."],
               video: ["Un video subacqueo della giornata, gratis", "Invii la prenotazione entro 24 ore con questo codice e Meko gira un breve video subacqueo del suo gruppo, gratis."] },
          code: "Il suo codice", copy: "Copia", copied: "Copiato", claim: "Prenota con il codice su WhatsApp", no: "No, grazie",
          perks: "Max 15 ospiti · Nessun anticipo · Cancellazione gratuita fino a 24 ore prima",
          hi: "Ciao Meko! [STAY] Vorrei prenotare con il mio codice {c}.", trip: "Escursione", date: "Data", hotel: "Hotel", name: "Nome", ad: "Adulti", kid: "Bambini",
          added: "Il codice {c} è già nel messaggio WhatsApp.", close: "Chiudi", loc: "it-IT" },
    pl: { k: "Zanim wyjdziesz", hot: "Twoja rezerwacja nie jest jeszcze wysłana. Dokończ ją teraz i zachowaj tę ofertę.", warm: "Planujesz dni w Marsa Alam? Ta oferta jest tylko dla Ciebie.",
          o: { pct5: ["5% taniej na wycieczkę", "Wyślij rezerwację w ciągu 24 godzin z tym kodem i zapłać 5% mniej za dowolną wycieczkę."],
               eur10: ["10 € taniej na rezerwację", "Wyślij rezerwację w ciągu 24 godzin z tym kodem: 10 € taniej, dowolna wycieczka, dowolna liczba osób."],
               video: ["Darmowy film spod wody z Twojego dnia", "Wyślij rezerwację w ciągu 24 godzin z tym kodem, a Meko nagra krótki film spod wody z Twoją grupą, za darmo."] },
          code: "Twój kod", copy: "Kopiuj", copied: "Skopiowano", claim: "Rezerwuj z kodem na WhatsApp", no: "Nie, dziękuję",
          perks: "Maks. 15 osób · Bez przedpłaty · Bezpłatne odwołanie do 24 h przed",
          hi: "Cześć Meko! [STAY] Chcę zarezerwować z kodem {c}.", trip: "Wycieczka", date: "Data", hotel: "Hotel", name: "Imię", ad: "Dorośli", kid: "Dzieci",
          added: "Twój kod {c} jest już w wiadomości WhatsApp.", close: "Zamknij", loc: "pl-PL" },
    cs: { k: "Než odejdete", hot: "Vaše rezervace ještě není odeslaná. Dokončete ji teď a nabídka vám zůstane.", warm: "Plánujete dny v Marsa Alam? Tahle nabídka je jen pro vás.",
          o: { pct5: ["Sleva 5 % na výlet", "Pošlete rezervaci do 24 hodin s tímto kódem a ušetříte 5 % na jakýkoli výlet."],
               eur10: ["Sleva 10 € na rezervaci", "Pošlete rezervaci do 24 hodin s tímto kódem: sleva 10 €, jakýkoli výlet, jakýkoli počet osob."],
               video: ["Podvodní video z vašeho dne zdarma", "Pošlete rezervaci do 24 hodin s tímto kódem a Meko natočí krátké podvodní video vaší skupiny, zdarma."] },
          code: "Váš kód", copy: "Kopírovat", copied: "Zkopírováno", claim: "Rezervovat s kódem přes WhatsApp", no: "Ne, děkuji",
          perks: "Max. 15 hostů · Bez zálohy · Zrušení zdarma do 24 h předem",
          hi: "Dobrý den, Meko! [STAY] Chci si rezervovat s kódem {c}.", trip: "Výlet", date: "Datum", hotel: "Hotel", name: "Jméno", ad: "Dospělí", kid: "Děti",
          added: "Váš kód {c} už je ve zprávě na WhatsApp.", close: "Zavřít", loc: "cs-CZ" },
    fr: { k: "Avant de partir", hot: "Votre réservation n'est pas encore envoyée. Terminez-la maintenant et gardez cette offre.", warm: "Vous organisez vos journées à Marsa Alam ? Celle-ci est pour vous.",
          o: { pct5: ["5 % de réduction sur votre excursion", "Envoyez votre réservation sous 24 heures avec ce code et économisez 5 % sur n'importe quelle excursion."],
               eur10: ["10 € de réduction sur votre réservation", "Envoyez votre réservation sous 24 heures avec ce code : 10 € de moins, toute excursion, tout groupe."],
               video: ["Une vidéo sous-marine de votre journée, offerte", "Envoyez votre réservation sous 24 heures avec ce code et Meko filme une courte vidéo sous-marine de votre groupe, offerte."] },
          code: "Votre code", copy: "Copier", copied: "Copié", claim: "Réserver avec mon code sur WhatsApp", no: "Non merci",
          perks: "15 personnes max · Aucun prépaiement · Annulation gratuite jusqu'à 24 h avant",
          hi: "Bonjour Meko ! [STAY] Je voudrais réserver avec mon code {c}.", trip: "Excursion", date: "Date", hotel: "Hôtel", name: "Nom", ad: "Adultes", kid: "Enfants",
          added: "Votre code {c} est déjà dans le message WhatsApp.", close: "Fermer", loc: "fr-FR" },
    nl: { k: "Voor je gaat", hot: "Je boeking is nog niet verstuurd. Rond hem nu af en houd dit aanbod.", warm: "Ben je je dagen in Marsa Alam aan het plannen? Dit is alleen voor jou.",
          o: { pct5: ["5% korting op je uitstap", "Stuur je boeking binnen 24 uur met deze code en bespaar 5% op elke uitstap."],
               eur10: ["10 € korting op je boeking", "Stuur je boeking binnen 24 uur met deze code: 10 € korting, elke uitstap, elke groepsgrootte."],
               video: ["Gratis onderwatervideo van je dag", "Stuur je boeking binnen 24 uur met deze code en Meko filmt een korte onderwatervideo van je groep, gratis."] },
          code: "Je code", copy: "Kopiëren", copied: "Gekopieerd", claim: "Boek met mijn code via WhatsApp", no: "Nee, bedankt",
          perks: "Max. 15 gasten · Geen vooruitbetaling · Gratis annuleren tot 24 uur vooraf",
          hi: "Hoi Meko! [STAY] Ik wil graag boeken met mijn code {c}.", trip: "Uitstap", date: "Datum", hotel: "Hotel", name: "Naam", ad: "Volwassenen", kid: "Kinderen",
          added: "Je code {c} staat al in je WhatsApp-bericht.", close: "Sluiten", loc: "nl-NL" }
  };
  var lang = (document.documentElement.lang || "en").slice(0, 2), T = L[lang] || L.en;
  var OF = (T.o[offer] || ["[ OFFER: waiting for Remon's choice ]", "[ Offer text goes here ]"]);

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function count(n) { try { if (window.maCount) window.maCount(n); } catch (e) {} }

  // A saved, still-valid code from an earlier popup: add it to the booking message.
  var saved = null;
  try { saved = JSON.parse(get(K_CODE) || "null"); } catch (e) {}
  if (saved && !(saved.until > Date.now())) saved = null;

  var form = document.getElementById("bkForm"), done = document.getElementById("bkDone");
  var sending = false;
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target : null; if (!t) return;
    if (t.closest(".bk-again")) sending = true;
    if (t.closest('a[href*="wa.me/"],.bk-again')) put(K_DONE, "1");   // they contacted us: never show the offer again
  }, true);
  var wo = window.open;
  window.open = function (u) {
    var a = Array.prototype.slice.call(arguments);
    if (sending && saved && typeof u === "string" && u.indexOf("wa.me/") > -1 && u.indexOf(encodeURIComponent(saved.code)) < 0) {
      a[0] = u.replace(/([?&]text=)([^&]*)/, function (m, p, t) {
        var s; try { s = decodeURIComponent(t); } catch (e) { s = ""; }
        return p + encodeURIComponent(s + "\n\n🎟 [STAY] Code: " + saved.code);
      });
      count("stay-used");
    }
    sending = false;
    return wo.apply(window, a);
  };
  function addNote() {
    if (!saved || !form || document.querySelector(".st-note")) return;
    var note = document.createElement("p");
    note.className = "st-note"; note.textContent = "🎟 " + T.added.replace("{c}", saved.code);
    var btn = form.querySelector(".btn-book");
    if (btn) btn.insertAdjacentElement("afterend", note);
    if (done) { var n2 = note.cloneNode(true), ag = done.querySelector(".bk-again"); if (ag) ag.insertAdjacentElement("beforebegin", n2); }
  }
  if (saved) { addStyle(); addNote(); }

  if (!test && (get(K_DONE) === "1" || get(K_SEEN))) { addStyle(); return; }

  // ---- interest ----
  var t0 = Date.now(), hot = false, maxScroll = 0, armedAt = t0 + (test ? 0 : 15000);
  if (form) {
    form.addEventListener("input", function () { hot = true; });
    form.addEventListener("change", function () { hot = true; });
  }
  function reviewOpen() { return done && !done.hidden; }
  function warm() { return Date.now() - t0 > 40000 && maxScroll > 0.5; }
  function interested() { return hot || reviewOpen() || warm(); }

  // ---- safe to show? ----
  var lastKey = 0, lastClick = 0;
  document.addEventListener("keydown", function () { lastKey = Date.now(); }, true);
  document.addEventListener("click", function () { lastClick = Date.now(); }, true);
  window.addEventListener("hashchange", function () { lastClick = Date.now(); });
  function busy() {
    if (Date.now() - lastKey < 2500) return true;                          // typing right now
    var m = document.querySelectorAll('[aria-modal="true"],.dl-ov,dialog[open]');
    for (var i = 0; i < m.length; i++) if (m[i].getClientRects().length && getComputedStyle(m[i]).visibility !== "hidden") return true;
    return false;
  }
  var shown = false;
  function maybe(why) {
    if (shown || Date.now() < armedAt) return;
    if (!test && (get(K_DONE) === "1" || get(K_SEEN))) return;
    if (!interested() && !test) return;
    if (busy()) return;
    show(why);
  }

  // ---- leaving signals ----
  var lastY = window.scrollY, lastT = Date.now();
  window.addEventListener("scroll", function () {
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight, tt = Date.now();
    if (h > 0) maxScroll = Math.max(maxScroll, y / h);
    // phones: a fast swipe back up towards the address bar = about to leave
    // (ignored right after a tap: menu and "Book" links scroll the page by themselves)
    if (lastY - y > window.innerHeight * 0.6 && tt - lastT < 500 && tt - lastClick > 2000) maybe("swipe-up");
    if (tt - lastT > 120) { lastY = y; lastT = tt; }
  }, { passive: true });
  document.addEventListener("mouseout", function (e) {          // desktop: mouse leaves through the top
    if (!e.relatedTarget && e.clientY <= 0) maybe("exit-top");
  });
  var away = 0;
  document.addEventListener("visibilitychange", function () {  // came back after checking another site or app
    if (document.hidden) away = Date.now();
    else if (away && Date.now() - away > 8000) setTimeout(function () { maybe("came-back"); }, 1200);
  });
  setInterval(function () {                                     // sitting on "Check your details" without sending
    if (reviewOpen() && !shown) {
      if (!reviewOpen.since) reviewOpen.since = Date.now();
      if (Date.now() - reviewOpen.since > 45000) maybe("review-idle");
    } else reviewOpen.since = 0;
  }, 5000);
  if (test && now) setTimeout(function () { maybe("test"); }, 400);

  // ---- popup ----
  function addStyle() {
    if (document.getElementById("st-css")) return;
    var st = document.createElement("style"); st.id = "st-css";
    st.textContent =
      ".st-note{margin:10px 0 0;font-size:.9rem;color:#0f6b52;font-weight:600}" +
      ".st-ov{position:fixed;inset:0;z-index:1100;background:rgba(12,44,66,.62);display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .25s}" +
      ".st-ov.on{opacity:1}@media(min-width:640px){.st-ov{align-items:center}}" +
      ".st-box{position:relative;background:#fff;color:var(--ink,#17242F);width:100%;max-width:440px;max-height:92vh;overflow:auto;border-radius:20px 20px 0 0;padding:26px 20px calc(18px + env(safe-area-inset-bottom,0px));transform:translateY(24px);transition:transform .3s;text-align:center}" +
      ".st-ov.on .st-box{transform:none}@media(min-width:640px){.st-box{border-radius:20px;padding:30px 28px 24px}}" +
      ".st-x{position:absolute;top:12px;right:12px;border:0;background:var(--sand,#F4EBDC);width:36px;height:36px;border-radius:50%;font-size:1.3rem;line-height:1;cursor:pointer;color:inherit}" +
      ".st-ic{font-size:2.2rem;line-height:1;margin-bottom:6px}" +
      ".st-k{text-transform:uppercase;letter-spacing:.08em;font-size:.75rem;font-weight:700;color:var(--teal,#1E9E93);margin:0}" +
      ".st-box h2{font-size:1.55rem;margin:6px 0 8px;color:var(--navy,#0C2C42)}" +
      ".st-s{color:var(--muted,#56687A);font-size:.95rem;margin:0 0 6px}.st-d{font-size:.95rem;margin:0 0 14px}" +
      ".st-cd{display:flex;align-items:center;justify-content:space-between;gap:10px;border:2px dashed var(--coral,#E9705E);border-radius:12px;padding:10px 12px;margin:0 0 14px;text-align:left}" +
      ".st-cd small{display:block;color:var(--muted,#56687A);font-size:.75rem}.st-cd b{font-size:1.2rem;letter-spacing:.05em;color:var(--navy,#0C2C42)}" +
      ".st-cp{border:0;background:var(--sand,#F4EBDC);border-radius:9px;padding:8px 12px;font:600 .85rem var(--sans,system-ui);cursor:pointer;color:inherit}" +
      ".st-go{width:100%}.st-no{display:block;margin:10px auto 0;border:0;background:none;color:var(--muted,#56687A);font:.9rem var(--sans,system-ui);text-decoration:underline;cursor:pointer;padding:6px}" +
      ".st-p{font-size:.8rem;color:var(--muted,#56687A);margin:12px 0 0}" +
      "@media(prefers-reduced-motion:reduce){.st-ov,.st-box{transition:none}}";
    document.head.appendChild(st);
  }

  function val(id) { var e = document.getElementById(id); return e && e.value ? e.value.trim() : ""; }
  function message() {
    var lines = [T.hi.replace("{c}", CODE)], trip = "";
    var sel = document.getElementById("bkTrip");
    if (sel && (hot || reviewOpen())) trip = sel.options[sel.selectedIndex].text;
    else { var h1 = document.querySelector("h1"); if (h1 && !form) trip = h1.textContent.replace(/\s+/g, " ").trim().slice(0, 80); }
    if (trip) lines.push(T.trip + ": " + trip);
    if (hot || reviewOpen()) {
      var d = val("bkDate"), nm = val("bkName"), ho = val("bkHotel"), ad = val("bkAd"), kd = val("bkKid");
      if (d) { try { var p = d.split("-"); d = new Intl.DateTimeFormat(T.loc, { weekday: "short", day: "numeric", month: "short" }).format(new Date(+p[0], +p[1] - 1, +p[2])); } catch (e) {} lines.push(T.date + ": " + d); }
      if (nm) lines.push(T.name + ": " + nm);
      if (ho) lines.push(T.hotel + ": " + ho);
      if (ad) lines.push(T.ad + ": " + ad + (kd && kd !== "0" ? " · " + T.kid + ": " + kd : ""));
    }
    return lines.join("\n");
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function show(why) {
    shown = true; addStyle();
    var until = Date.now() + DAY;
    if (!test) { put(K_SEEN, String(Date.now())); put(K_CODE, JSON.stringify({ code: CODE, until: until })); }
    saved = { code: CODE, until: until }; addNote();
    count("stay-show-" + why);
    var last = document.activeElement;
    var ov = document.createElement("div");
    ov.className = "st-ov";
    ov.innerHTML = '<div class="st-box" role="dialog" aria-modal="true" aria-labelledby="stT">' +
      '<button type="button" class="st-x" aria-label="' + esc(T.close) + '">×</button>' +
      '<div class="st-ic" aria-hidden="true">' + (offer === "video" ? "🎥" : "🐢") + '</div>' +
      '<p class="st-k">' + esc(T.k) + '</p><h2 id="stT">' + esc(OF[0]) + '</h2>' +
      '<p class="st-s">' + esc(hot || reviewOpen() ? T.hot : T.warm) + '</p><p class="st-d">' + esc(OF[1]) + '</p>' +
      '<div class="st-cd"><div><small>' + esc(T.code) + '</small><b>' + esc(CODE) + '</b></div><button type="button" class="st-cp">' + esc(T.copy) + '</button></div>' +
      '<a class="btn btn-wa st-go" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-wa"/></svg><span>' + esc(T.claim) + '</span></a>' +
      '<button type="button" class="st-no">' + esc(T.no) + '</button>' +
      '<p class="st-p">' + esc(T.perks) + '</p></div>';
    document.body.appendChild(ov);
    var go = ov.querySelector(".st-go");
    go.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(message());
    requestAnimationFrame(function () { ov.classList.add("on"); });
    go.focus();
    function close(how) {
      count("stay-" + how); ov.classList.remove("on");
      document.removeEventListener("keydown", key);
      setTimeout(function () { ov.remove(); }, 260);
      if (last && last.focus) try { last.focus(); } catch (e) {}
    }
    function key(e) {
      if (e.key === "Escape") close("close");
      if (e.key === "Tab") {           // keep focus inside the popup
        var f = ov.querySelectorAll("a,button"), a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    }
    document.addEventListener("keydown", key);
    ov.querySelector(".st-x").onclick = function () { close("close"); };
    ov.querySelector(".st-no").onclick = function () { close("no-thanks"); };
    ov.addEventListener("click", function (e) { if (e.target === ov) close("close"); });
    go.addEventListener("click", function () { count("stay-claim"); put(K_DONE, "1"); setTimeout(function () { close("claimed"); }, 300); });
    ov.querySelector(".st-cp").onclick = function () {
      var b = this;
      try { navigator.clipboard.writeText(CODE).then(function () { b.textContent = T.copied; }); } catch (e) {}
    };
  }
})();
