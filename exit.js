/* MantaAlam welcome offer for hesitant visitors
   When a visitor is about to leave a trip page, a coupon with a flying manta
   offers 10 % off. The code (MANTA-EEERRC) is valid for 3 days and is read by
   coupon.js in the booking form. Shown once per visit (browser session); ?offer=1 forces it for testing. */
(function () {
  "use strict";
  var A = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ", EPOCH = Date.UTC(2026, 0, 1), DAY = 864e5, VALID_DAYS = 3, KEY = "ma_welcome";
  var S = {
    en: { t: "Before you go: 10% off", s: "A little welcome gift from Meko for your trip. Valid for 3 days.", use: "Use my 10% now", copy: "Copy code", copied: "Copied ✓", no: "No thanks", fine: "One code per booking · No prepayment · Pay on the day", valid: "Valid until {d}", close: "Close", loc: "en-GB" },
    de: { t: "Bevor Sie gehen: 10 % Rabatt", s: "Ein kleines Willkommensgeschenk von Meko für Ihren Ausflug. 3 Tage gültig.", use: "Meine 10 % jetzt nutzen", copy: "Code kopieren", copied: "Kopiert ✓", no: "Nein danke", fine: "Ein Code pro Buchung · Keine Vorauszahlung · Zahlung am Tag", valid: "Gültig bis {d}", close: "Schließen", loc: "de-DE" },
    it: { t: "Prima di andare: 10% di sconto", s: "Un piccolo regalo di benvenuto da Meko per la tua gita. Valido 3 giorni.", use: "Usa subito il mio 10%", copy: "Copia il codice", copied: "Copiato ✓", no: "No, grazie", fine: "Un codice per prenotazione · Nessun anticipo · Paghi il giorno stesso", valid: "Valido fino al {d}", close: "Chiudi", loc: "it-IT" },
    pl: { t: "Zanim wyjdziesz: 10% rabatu", s: "Mały prezent powitalny od Meko na Twoją wycieczkę. Ważny 3 dni.", use: "Użyj moich 10% teraz", copy: "Kopiuj kod", copied: "Skopiowano ✓", no: "Nie, dziękuję", fine: "Jeden kod na rezerwację · Bez przedpłaty · Płatność w dniu wycieczki", valid: "Ważny do {d}", close: "Zamknij", loc: "pl-PL" },
    cs: { t: "Než odejdete: sleva 10 %", s: "Malý uvítací dárek od Meka na váš výlet. Platí 3 dny.", use: "Použít mých 10 % hned", copy: "Kopírovat kód", copied: "Zkopírováno ✓", no: "Ne, děkuji", fine: "Jeden kód na rezervaci · Bez zálohy · Platba v den výletu", valid: "Platí do {d}", close: "Zavřít", loc: "cs-CZ" },
    fr: { t: "Avant de partir : −10 %", s: "Un petit cadeau de bienvenue de Meko pour votre excursion. Valable 3 jours.", use: "Utiliser mes 10 % maintenant", copy: "Copier le code", copied: "Copié ✓", no: "Non merci", fine: "Un code par réservation · Sans prépaiement · Paiement le jour même", valid: "Valable jusqu'au {d}", close: "Fermer", loc: "fr-FR" },
    nl: { t: "Voor je gaat: 10% korting", s: "Een klein welkomstcadeau van Meko voor je uitstapje. 3 dagen geldig.", use: "Gebruik nu mijn 10%", copy: "Code kopiëren", copied: "Gekopieerd ✓", no: "Nee, bedankt", fine: "Eén code per boeking · Geen vooruitbetaling · Betalen op de dag zelf", valid: "Geldig tot {d}", close: "Sluiten", loc: "nl-NL" }
  };
  var L = S[document.documentElement.lang] || S.en;

  function chk(b) { var h = 7; for (var i = 0; i < b.length; i++) h = (h * 131 + b.charCodeAt(i)) % 1000003; return A.charAt(h % 32); }
  function today() { var n = new Date(); return Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()); }
  function makeCode(exp) {
    var d = Math.round((exp - EPOCH) / DAY), r = "";
    for (var i = 0; i < 2; i++) r += A.charAt(Math.floor(Math.random() * 32));
    var b = "MANTA-" + A.charAt(d >> 10 & 31) + A.charAt(d >> 5 & 31) + A.charAt(d & 31) + r;
    return b + chk(b);
  }
  function fd(t) { try { return new Intl.DateTimeFormat(L.loc, { day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(t)); } catch (e) { return new Date(t).toISOString().slice(0, 10); } }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; } }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }

  try { var q = new URLSearchParams(location.search); if (q.get("c") || q.get("coupon")) return; } catch (e) {}
  var SK = "ma_welcome_s", force = false;
  try { force = new URLSearchParams(location.search).get("offer") === "1"; } catch (e) {}
  function seenNow() { try { return !!sessionStorage.getItem(SK); } catch (e) { return false; } }
  if (!force && seenNow()) return;

  // Where the "use" button leads: this trip's booking form, or the home booking form
  var form = document.getElementById("bkForm");
  var trips = {}, tripHref = "";
  [].forEach.call(document.querySelectorAll('a[href*="?trip="]'), function (a) {
    var m = /\?trip=([a-z0-9-]+)/.exec(a.getAttribute("href")); if (m) { trips[m[1]] = 1; tripHref = tripHref || a.getAttribute("href"); }
  });
  var logo = document.querySelector("a.logo"), home = logo ? logo.getAttribute("href") : "./";
  function target(code) {
    var base = Object.keys(trips).length === 1 ? tripHref.split("#")[0] : home;
    return base + (base.indexOf("?") > -1 ? "&" : "?") + "c=" + encodeURIComponent(code) + "#book";
  }

  var T0 = Date.now(), shown = false, busy = false;
  // Visitors who already went for WhatsApp or the booking form are not hesitant
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest('a[href*="wa.me"],a[href*="#book"],a[href*="#taxiBook"],.bk-again,#tbSend') : null;
    if (a && !(ov && ov.contains(a))) busy = true;
  }, true);
  if (form) form.addEventListener("submit", function () { busy = true; }, true);

  var css = ".mx-ov{position:fixed;inset:0;z-index:1000;background:rgba(8,24,36,.55);display:flex;align-items:center;justify-content:center;padding:16px;padding-bottom:max(16px,env(safe-area-inset-bottom,0px));opacity:0;transition:opacity .25s}" +
    ".mx-ov.on{opacity:1}.mx{position:relative;width:100%;max-width:420px;max-height:calc(100svh - 32px);overflow:auto;background:#fff;color:#0C2C42;border-radius:22px;box-shadow:0 24px 60px rgba(0,0,0,.35);transform:translateY(24px) scale(.97);transition:transform .35s cubic-bezier(.2,.9,.3,1.2)}" +
    ".mx-ov.on .mx{transform:none}.mx-sea{display:block;width:100%;height:150px;border-radius:22px 22px 0 0}" +
    ".mx-x{position:absolute;top:10px;right:10px;width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.18);color:#fff;font-size:24px;line-height:1;cursor:pointer}" +
    ".mx-b{padding:18px 22px 20px;text-align:center}.mx-b h2{font-family:var(--serif,Georgia,serif);font-size:1.7rem;line-height:1.15;margin:0 0 6px}.mx-b p{margin:0;color:#4d6476;font-size:1rem}" +
    ".mx-tk{display:grid;grid-template-columns:minmax(0,1fr) 92px;margin:16px 0;border-radius:14px;overflow:hidden;border:1px solid #cfe0e7;text-align:left;position:relative}" +
    ".mx-tk::before,.mx-tk::after{content:'';position:absolute;right:82px;width:20px;height:20px;border-radius:50%;background:#fff;border:1px solid #cfe0e7}.mx-tk::before{top:-11px}.mx-tk::after{bottom:-11px}" +
    ".mx-tm{padding:12px 16px;background:linear-gradient(135deg,#E6F6F4,#fff 70%)}.mx-tm small{display:block;font-weight:700;color:#1E9E93;font-size:.8rem}" +
    ".mx-code{display:block;font:700 1.45rem/1.2 var(--serif,Georgia,serif);letter-spacing:.03em;margin:2px 0;overflow-wrap:anywhere}.mx-tm span{font-size:.85rem;color:#4d6476}" +
    ".mx-ts{display:flex;align-items:center;justify-content:center;background:#E9705E;color:#fff;font:700 1.6rem/1 var(--serif,Georgia,serif);border-left:2px dashed #fff}" +
    ".mx-go{display:flex;width:100%;justify-content:center}.mx-row{display:flex;gap:8px;justify-content:center;margin-top:10px;flex-wrap:wrap}" +
    ".mx-l{background:none;border:0;color:#0C2C42;font:500 .95rem var(--sans,system-ui,sans-serif);text-decoration:underline;cursor:pointer;min-height:40px;padding:0 8px}.mx-b .mx-f{font-size:.78rem;margin-top:8px}" +
    ".mx-fly{animation:mxX 9s linear infinite}.mx-bob{animation:mxY 1.5s ease-in-out infinite alternate}.mx-w{transform-box:fill-box;animation:mxF 1.5s ease-in-out infinite}.mx-wu{transform-origin:50% 100%}.mx-wl{transform-origin:50% 0}" +
    ".mx-bu{animation:mxB 4s ease-in infinite;opacity:0}.mx-bu:nth-child(2){animation-delay:1.2s}.mx-bu:nth-child(3){animation-delay:2.1s}.mx-bu:nth-child(4){animation-delay:3s}" +
    "@keyframes mxX{from{transform:translateX(-150px)}to{transform:translateX(470px)}}@keyframes mxY{from{transform:translateY(-7px) rotate(-3deg)}to{transform:translateY(7px) rotate(3deg)}}" +
    "@keyframes mxF{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.42)}}@keyframes mxB{0%{transform:translateY(0);opacity:0}20%{opacity:.7}100%{transform:translateY(-120px);opacity:0}}" +
    "@media(prefers-reduced-motion:reduce){.mx-fly,.mx-bob,.mx-w,.mx-bu{animation:none}.mx-fly{transform:translateX(130px)}.mx-ov,.mx{transition:none}}" +
    "@media(max-width:520px){.mx-ov{align-items:flex-end;padding:0}.mx{max-width:none;border-radius:22px 22px 0 0;padding-bottom:env(safe-area-inset-bottom,0px)}}";

  var manta = '<g class="mx-fly"><g class="mx-bob"><g transform="translate(0 6) scale(.78)">' +
    '<path d="M60 70C40 71 20 74 0 78" stroke="#0a2230" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<path class="mx-w mx-wu" d="M138 64C120 40 100 14 76 4C82 26 76 48 60 64Z" fill="url(#mxG)"/>' +
    '<path class="mx-w mx-wl" d="M138 76C120 100 100 126 76 136C82 114 76 92 60 76Z" fill="url(#mxG2)"/>' +
    '<path d="M152 70C152 60 141 58 128 60L64 64C55 66 55 74 64 76L128 80C141 82 152 80 152 70Z" fill="#123447"/>' +
    '<path d="M147 63C157 59 162 61 160 66C155 66 151 66 147 66ZM147 77C157 81 162 79 160 74C155 74 151 74 147 74Z" fill="#123447"/>' +
    '<path d="M126 62C116 56 106 50 98 48C104 56 108 60 112 63ZM126 78C116 84 106 90 98 92C104 84 108 80 112 77Z" fill="#e8f1f4" opacity=".55"/>' +
    '</g></g></g>';
  var svg = '<svg class="mx-sea" viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
    '<defs><linearGradient id="mxS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E9E93"/><stop offset=".55" stop-color="#14628C"/><stop offset="1" stop-color="#0C2C42"/></linearGradient>' +
    '<linearGradient id="mxG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b5a73"/><stop offset="1" stop-color="#0e2c3d"/></linearGradient>' +
    '<linearGradient id="mxG2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2b5a73"/><stop offset="1" stop-color="#0e2c3d"/></linearGradient></defs>' +
    '<rect width="400" height="150" fill="url(#mxS)"/>' +
    '<g fill="#fff" opacity=".08"><path d="M40 0h40L20 150H-10Z"/><path d="M170 0h26L150 150h-40Z"/><path d="M300 0h46L300 150h-30Z"/></g>' +
    '<path d="M0 138C60 128 120 146 200 136S330 128 400 140V150H0Z" fill="#E8D9B5" opacity=".9"/>' +
    '<g fill="none" stroke="#fff" stroke-width="1.5"><circle class="mx-bu" cx="60" cy="130" r="4"/><circle class="mx-bu" cx="250" cy="134" r="3"/><circle class="mx-bu" cx="330" cy="128" r="5"/><circle class="mx-bu" cx="150" cy="132" r="3"/></g>' +
    manta + '</svg>';

  var ov = null, lastFocus = null, pending = null;
  function close() {
    if (!ov) return;
    if (pending) { var next = pending; pending = null; location.href = next; }
    ov.classList.remove("on");
    var o = ov; ov = null;
    setTimeout(function () { o.remove(); }, 250);
    document.removeEventListener("keydown", onKey);
    if (lastFocus && lastFocus.focus) try { lastFocus.focus(); } catch (e) {}
  }
  function onKey(e) { if (e.key === "Escape") close(); }

  function open(min) {
    if (shown || busy || Date.now() - T0 < (min || 8000)) return false;
    if (!force && seenNow()) { shown = true; return false; }
    if (document.querySelector("dialog[open]")) return false;
    shown = true;
    var st = load(), code, exp;
    if (st && st.code && st.exp >= today()) { code = st.code; exp = st.exp; }
    else { exp = today() + VALID_DAYS * DAY; code = makeCode(exp); }
    save({ code: code, exp: exp, seen: Date.now() });
    try { sessionStorage.setItem(SK, "1"); } catch (e) {}

    var s = document.createElement("style"); s.textContent = css; document.head.appendChild(s);
    ov = document.createElement("div"); ov.className = "mx-ov";
    ov.innerHTML = '<div class="mx" role="dialog" aria-modal="true" aria-labelledby="mxT">' + svg +
      '<button type="button" class="mx-x">×</button><div class="mx-b"><h2 id="mxT"></h2><p class="mx-s"></p>' +
      '<div class="mx-tk"><div class="mx-tm"><small>MantaAlam · Marsa Alam</small><b class="mx-code"></b><span class="mx-v"></span></div><div class="mx-ts">−10%</div></div>' +
      '<a class="btn btn-book mx-go"></a><div class="mx-row"><button type="button" class="mx-l mx-cp"></button><button type="button" class="mx-l mx-no"></button></div><p class="mx-f"></p></div></div>';
    function $(c) { return ov.querySelector(c); }
    $(".mx-x").setAttribute("aria-label", L.close);
    $("#mxT").textContent = L.t; $(".mx-s").textContent = L.s; $(".mx-code").textContent = code;
    $(".mx-v").textContent = L.valid.replace("{d}", fd(exp)); $(".mx-cp").textContent = L.copy; $(".mx-no").textContent = L.no; $(".mx-f").textContent = L.fine;
    var go = $(".mx-go"); go.textContent = L.use;
    if (form && document.getElementById("bkCoupon")) {
      go.href = "#book";
      go.addEventListener("click", function () {
        var i = document.getElementById("bkCoupon"); i.value = code;
        try { i.dispatchEvent(new Event("input", { bubbles: true })); } catch (e) {}
        close();
      });
    } else { go.href = target(code); }
    $(".mx-cp").addEventListener("click", function () {
      var b = this;
      function ok() { b.textContent = L.copied; }
      try { navigator.clipboard.writeText(code).then(ok, function () {}); } catch (e) {}
    });
    $(".mx-x").addEventListener("click", close); $(".mx-no").addEventListener("click", close);
    ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
    document.addEventListener("keydown", onKey);
    document.body.appendChild(ov);
    lastFocus = document.activeElement;
    requestAnimationFrame(function () { if (ov) { ov.classList.add("on"); go.focus({ preventScroll: true }); } });
    return true;
  }

  // Trip pages: "Home", "All trips", breadcrumb or logo = leaving this trip.
  // Show the offer first; closing it continues to the page they asked for.
  if (!form) document.addEventListener("click", function (e) {
    if (ov || shown || busy || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest ? e.target.closest(".tpg-back a[href], .crumbs a[href], a.logo[href]") : null;
    if (!a || a.target === "_blank") return;
    if (!open(3000)) return;
    e.preventDefault();
    pending = a.href;
  });
  // Desktop: the mouse heads for the tabs or the address bar
  document.addEventListener("mouseout", function (e) { if (!e.relatedTarget && e.clientY <= 0) open(); });
  // Phones and tablets: a quick scroll back up after reading, or coming back from another tab
  var lastY = window.scrollY, lastT = Date.now(), deep = false;
  window.addEventListener("scroll", function () {
    var y = window.scrollY, t = Date.now(), h = document.documentElement.scrollHeight - window.innerHeight;
    if (h > 0 && y / h > 0.4) deep = true;
    if (deep && Date.now() - T0 > 20000 && lastY - y > window.innerHeight * 0.6 && t - lastT < 600) open();
    if (t - lastT > 600 || y > lastY) { lastY = y; lastT = t; }
  }, { passive: true });
  var hiddenAt = 0;
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { hiddenAt = Date.now(); }
    else if (hiddenAt && hiddenAt - T0 > 15000) { setTimeout(open, 600); }
  });
})();
