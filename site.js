/* MantaAlam site script
   >>> After you create your Google Business Profile, paste your review link here: */
var GOOGLE_REVIEW_URL = "https://maps.app.goo.gl/S1Ef3LDHTmreBn1dA";
// Show a "See on Google" link next to "See on Facebook" (set to false to hide it)
var SHOW_GOOGLE_LINK = true;
// Tripadvisor listing, shown as "See on Tripadvisor" after the Google link (empty to hide it)
var TRIPADVISOR_URL = "https://www.tripadvisor.com/Attraction_Review-g311425-d34848106-Reviews-MantaAlam-Marsa_Alam_Red_Sea_and_Sinai.html";

// Anti-clickjacking: refuse to run inside another site's frame
if (window.top !== window.self) { try { window.top.location = window.self.location.href; } catch (e) { document.documentElement.style.display = "none"; } }

(function () {
  // Google review button: shown only when the link above is filled in
  var g = document.getElementById("gReview");
  if (g && GOOGLE_REVIEW_URL) { g.href = GOOGLE_REVIEW_URL; g.hidden = false; }

  // "See on Google" link, in the page's language, next to the Facebook link
  var fb = document.querySelector("#reviews .fb-link");
  if (fb && GOOGLE_REVIEW_URL && SHOW_GOOGLE_LINK) {
    var GTXT = { en: "See on Google", de: "Auf Google ansehen", it: "Vedi su Google",
                 pl: "Zobacz w Google", cs: "Zobrazit na Google",
                 fr: "Voir sur Google", nl: "Bekijk op Google",
                 ru: "Смотреть в Google", uk: "Переглянути в Google",
                 ro: "Vezi pe Google" };
    var gl = document.createElement("a");
    gl.className = "fb-link";
    gl.href = GOOGLE_REVIEW_URL;
    gl.target = "_blank"; gl.rel = "noopener";
    gl.textContent = GTXT[document.documentElement.lang] || GTXT.en;
    fb.style.marginRight = "18px";
    fb.parentNode.insertBefore(gl, fb.nextSibling);
  }

  // "See on Tripadvisor" link, in the page's language, after the Google link
  if (fb && TRIPADVISOR_URL) {
    var TTXT = { en: "See on Tripadvisor", de: "Auf Tripadvisor ansehen", it: "Vedi su Tripadvisor",
                 pl: "Zobacz na Tripadvisor", cs: "Zobrazit na Tripadvisoru",
                 fr: "Voir sur Tripadvisor", nl: "Bekijk op Tripadvisor",
                 ru: "Смотреть на Tripadvisor", uk: "Переглянути на Tripadvisor",
                 ro: "Vezi pe Tripadvisor" };
    var ta = document.createElement("a");
    ta.className = "fb-link";
    ta.href = TRIPADVISOR_URL;
    ta.target = "_blank"; ta.rel = "noopener";
    ta.textContent = TTXT[document.documentElement.lang] || TTXT.en;
    var prev = (gl && gl.parentNode) ? gl : fb;
    prev.style.marginRight = "18px";
    prev.parentNode.insertBefore(ta, prev.nextSibling);
  }

  // Language dropdown navigates to the page in that language
  var sel = document.getElementById("lang");
  if (sel) sel.addEventListener("change", function () {
    try { localStorage.setItem("ma_lang_ok", "1"); } catch (e) {}
    location.href = sel.value;
  });

  // Language hint and language menu cue (no redirect: crawlers and guests always stay on the page they opened)
  var FLAGS = {
    en: '<rect width="20" height="14" fill="#012169"/><path d="M0 0l20 14M20 0L0 14" stroke="#fff" stroke-width="3"/><path d="M0 0l20 14M20 0L0 14" stroke="#C8102E" stroke-width="1"/><path d="M10 0v14M0 7h20" stroke="#fff" stroke-width="4.5"/><path d="M10 0v14M0 7h20" stroke="#C8102E" stroke-width="2.5"/>',
    de: '<rect width="20" height="14" fill="#FFCE00"/><rect width="20" height="9.33" fill="#DD0000"/><rect width="20" height="4.67" fill="#000"/>',
    it: '<rect width="20" height="14" fill="#CE2B37"/><rect width="13.33" height="14" fill="#fff"/><rect width="6.67" height="14" fill="#009246"/>',
    fr: '<rect width="20" height="14" fill="#EF4135"/><rect width="13.33" height="14" fill="#fff"/><rect width="6.67" height="14" fill="#0055A4"/>',
    nl: '<rect width="20" height="14" fill="#21468B"/><rect width="20" height="9.33" fill="#fff"/><rect width="20" height="4.67" fill="#AE1C28"/>',
    ru: '<rect width="20" height="14" fill="#D52B1E"/><rect width="20" height="9.33" fill="#0039A6"/><rect width="20" height="4.67" fill="#fff"/>',
    ro: '<rect width="20" height="14" fill="#002B7F"/><rect x="6.67" width="13.33" height="14" fill="#FCD116"/><rect x="13.33" width="6.67" height="14" fill="#CE1126"/>',
    uk: '<rect width="20" height="14" fill="#FFD700"/><rect width="20" height="7" fill="#0057B7"/>',
    pl: '<rect width="20" height="14" fill="#DC143C"/><rect width="20" height="7" fill="#fff"/>',
    cs: '<rect width="20" height="14" fill="#D7141A"/><rect width="20" height="7" fill="#fff"/><path d="M0 0l10 7-10 7z" fill="#11457E"/>'
  };
  function flag(l) { return FLAGS[l] ? '<svg class="lflag" viewBox="0 0 20 14" aria-hidden="true">' + FLAGS[l] + "</svg>" : ""; }
  var MSG = {
    en: ["This page is also in English", "Read in English", "Close"],
    de: ["Diese Seite gibt es auch auf Deutsch", "Auf Deutsch lesen", "Schließen"],
    it: ["Questa pagina c'è anche in italiano", "Leggi in italiano", "Chiudi"],
    pl: ["Ta strona jest też po polsku", "Czytaj po polsku", "Zamknij"],
    cs: ["Tato stránka je i v češtině", "Číst česky", "Zavřít"],
    fr: ["Cette page existe aussi en français", "Lire en français", "Fermer"],
    nl: ["Deze pagina is er ook in het Nederlands", "Lees in het Nederlands", "Sluiten"],
    ru: ["Эта страница есть и на русском", "Читать на русском", "Закрыть"],
    ro: ["Pagina aceasta există și în română", "Citește în română", "Închide"],
    uk: ["Ця сторінка є й українською", "Читати українською", "Закрити"]
  };
  var WORD = { en: "languages", de: "Sprachen", it: "lingue", pl: "języków", cs: "jazyků",
               fr: "langues", nl: "talen", ru: "языков", uk: "мов", ro: "limbi" };
  var CODE = { "English": "en", "Deutsch": "de", "Italiano": "it", "Polski": "pl", "Čeština": "cs",
               "Français": "fr", "Nederlands": "nl", "Русский": "ru", "Українська": "uk", "Română": "ro" };

  var lcss = document.createElement("style");
  lcss.textContent =
    ".lflag{width:20px;height:14px;border-radius:2px;flex:none;box-shadow:0 0 0 1px rgba(0,0,0,.14)}" +
    ".lsw{position:relative;margin-left:auto}" +
    ".lsw-b{display:inline-flex;align-items:center;gap:7px;height:38px;font:700 .86rem var(--sans);color:var(--ink);border:1px solid var(--line);border-radius:8px;padding:0 9px;background:#fff;cursor:pointer}" +
    ".lsw-b:hover{border-color:#C9BBA0}.lsw-b:focus-visible{outline:3px solid var(--ocean);outline-offset:2px}" +
    ".lsw-g{position:relative;width:17px;height:17px;flex:none}.lsw-g svg{width:17px;height:17px;display:block}" +
    ".lsw-n{position:absolute;right:-7px;top:-7px;min-width:14px;height:14px;border-radius:7px;background:var(--teal);color:#fff;font:700 9px/14px var(--sans);text-align:center;padding:0 2px}" +
    ".lsw-c{width:9px;height:9px;flex:none;transition:transform .15s}.lsw.open .lsw-c{transform:rotate(180deg)}" +
    ".lsw-m{display:none;position:absolute;right:0;top:calc(100% + 8px);min-width:220px;background:#fff;border:1px solid var(--line);border-radius:12px;box-shadow:0 14px 34px rgba(12,44,66,.2);padding:6px;z-index:60}" +
    ".lsw.open .lsw-m{display:block}" +
    ".lsw-h{font:700 .8rem var(--sans);color:var(--muted);padding:6px 10px 8px;border-bottom:1px solid var(--line);margin-bottom:4px}" +
    ".lsw-m a{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:8px;color:var(--ink);text-decoration:none;font:500 .95rem var(--sans)}" +
    ".lsw-m a:hover,.lsw-m a:focus{background:var(--sand);outline:none}" +
    ".lsw-m a[aria-current]{font-weight:700;background:#F2F6F8}" +
    ".lsw-m a b{font:700 .76rem var(--sans);color:var(--muted);width:20px}" +
    "@media(min-width:980px){.lsw{margin-left:0}}" +
    ".lbar{padding:7px 0;font-size:.88rem}.lbar .wrap{gap:10px}" +
    ".lbar .lmsg{display:flex;align-items:center;gap:8px;min-width:0}" +
    ".lbar .lflag{box-shadow:0 0 0 1px rgba(255,255,255,.4)}" +
    ".lbar a.lgo{background:#fff;color:var(--navy);text-decoration:none;border-radius:999px;padding:6px 12px;white-space:nowrap;font-weight:700;margin-left:auto}" +
    ".lbar a.lgo:hover{background:var(--sand)}" +
    "@media(max-width:420px){.lbar .ltxt{display:none}}";
  document.head.appendChild(lcss);

  var page = document.documentElement.lang;
  // Language button: globe with the number of languages, current flag and code; opens a list of flags, codes and names
  if (sel && sel.options.length > 1) {
    var opts = [].slice.call(sel.options), n = opts.length, cur = page;
    var rows = opts.map(function (o) {
      var name = o.textContent.trim(), code = CODE[name] || "";
      if (o.selected) cur = code || cur;
      return '<a href="' + o.value + '" lang="' + code + '" hreflang="' + code + '"' + (o.selected ? ' aria-current="page"' : "") + ">" +
        flag(code) + "<b>" + code.toUpperCase() + "</b>" + name + "</a>";
    }).join("");
    var head = "🌐 " + n + " " + (WORD[page] || WORD.en);
    var sw = document.createElement("div");
    sw.className = "lsw";
    sw.innerHTML = '<button type="button" class="lsw-b" aria-haspopup="true" aria-expanded="false" aria-label="' +
      (sel.getAttribute("aria-label") || "Language") + ": " + head.slice(3) + '" title="' + head.slice(3) + '">' +
      '<span class="lsw-g" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#0C2C42" stroke-width="1.8"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.6 2.7 3.9 5.9 3.9 9.5s-1.3 6.8-3.9 9.5c-2.6-2.7-3.9-5.9-3.9-9.5s1.3-6.8 3.9-9.5z"/></svg><span class="lsw-n">' + n + "</span></span>" +
      flag(cur) + "<span>" + cur.toUpperCase() + "</span>" +
      '<svg class="lsw-c" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5L5 7l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>' +
      '<div class="lsw-m"><div class="lsw-h">' + head + "</div>" + rows + "</div>";
    sel.parentNode.insertBefore(sw, sel);
    sel.hidden = true; sel.style.display = "none";
    var btn = sw.querySelector(".lsw-b");
    var setOpen = function (on) { sw.classList.toggle("open", on); btn.setAttribute("aria-expanded", on ? "true" : "false"); };
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var on = !sw.classList.contains("open"); setOpen(on);
      if (on) { var f = sw.querySelector(".lsw-m a[aria-current]") || sw.querySelector(".lsw-m a"); if (f) f.focus(); }
    });
    document.addEventListener("click", function (e) { if (!sw.contains(e.target)) setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && sw.classList.contains("open")) { setOpen(false); btn.focus(); } });
    [].forEach.call(sw.querySelectorAll(".lsw-m a"), function (a) {
      a.addEventListener("click", function () { try { localStorage.setItem("ma_lang_ok", "1"); } catch (e) {} });
    });
  }

  var dismissed = false;
  try { dismissed = !!localStorage.getItem("ma_lang_ok"); } catch (e) {}
  var want = "";
  var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ""];
  for (var i = 0; i < list.length; i++) {
    var c = String(list[i] || "").slice(0, 2).toLowerCase();
    if (c === "sk") c = "cs";
    if (MSG[c]) { want = c; break; }
  }
  var alt = want && document.querySelector('link[rel="alternate"][hreflang="' + want + '"]');
  if (!dismissed && want && want !== page && alt) {
    var m = MSG[want];
    var bar = document.createElement("div");
    bar.className = "lbar";
    bar.setAttribute("lang", want);
    bar.innerHTML = '<div class="wrap"><span class="lmsg">' + flag(want) + '<span class="ltxt">' + m[0] + '</span></span>' +
      '<a class="lgo" href="' + alt.href + '">' + m[1] + ' →</a>' +
      '<button type="button" aria-label="' + m[2] + '">×</button></div>';
    document.body.insertBefore(bar, document.body.firstChild);
    bar.querySelector("button").onclick = function () {
      bar.remove();
      try { localStorage.setItem("ma_lang_ok", "1"); } catch (e) {}
    };
  }

  // Sticky booking bar on mobile
  var sticky = document.getElementById("sticky");
  var hero = document.querySelector(".hero");
  var end = document.getElementById("book");
  if (sticky && hero && end) {
    var onScroll = function () {
      var past = hero.getBoundingClientRect().bottom < 0;
      var atEnd = end.getBoundingClientRect().top < window.innerHeight;
      sticky.classList.toggle("on", past && !atEnd);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
  }
})();

// Last-minute deals button (reads deals.txt; hidden when there are none)
(function () {
  if (document.querySelector(".legal")) return;
  var s = document.createElement("script");
  s.src = "deals.js?v=6"; s.defer = true;
  document.head.appendChild(s);
})();

// New Year effects (fireworks, message, snow, lights), loaded after the page is ready
(function () {
  function go() { var s = document.createElement("script"); s.src = "xmas.js?v=12"; document.head.appendChild(s); }
  if (document.readyState === "complete") setTimeout(go, 300);
  else window.addEventListener("load", function () { setTimeout(go, 300); });
})();

// Phones: keep floating extras (deals card, Christmas buttons) off the screen
// while the hero booking buttons are visible, so nothing covers them.
(function () {
  var c = document.querySelector(".hero-ctas"), de = document.documentElement;
  if (!c || !("IntersectionObserver" in window)) return;
  var st = document.createElement("style");
  st.textContent = "@media(max-width:899px){html.hero-cta .dl-card,html.hero-cta .dl-mini,html.hero-cta .xm-tg,html.hero-cta .xm-sd{opacity:0!important;visibility:hidden!important;pointer-events:none!important}}";
  document.head.appendChild(st);
  new IntersectionObserver(function (e) { de.classList.toggle("hero-cta", e[0].isIntersecting); }).observe(c);
})();

// Cookie-free visitor counts (GoatCounter): page views + WhatsApp clicks.
// No cookies, no personal data, no third-party script. Set GC to the
// GoatCounter site code (https://CODE.goatcounter.com) to switch it on.
(function () {
  var GC = "";
  if (!GC || /localhost|127\.0\.0\.1|\.test$/.test(location.hostname)) return;
  var END = "https://" + GC + ".goatcounter.com/count";
  function send(p, t, ev) {
    var q = "?p=" + encodeURIComponent(p) + "&t=" + encodeURIComponent(t || document.title) +
      (ev ? "&e=true" : "&r=" + encodeURIComponent(document.referrer || "")) +
      "&s=" + encodeURIComponent(screen.width + "," + screen.height + "," + (window.devicePixelRatio || 1)) + "&rnd=" + Math.random().toString(36).slice(2);
    try { if (navigator.sendBeacon && navigator.sendBeacon(END + q)) return; } catch (e) {}
    var i = new Image(); i.src = END + q;
  }
  send(location.pathname);
  var page = location.pathname;
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me/"]');
    if (a) send("whatsapp-link", page, true);
  }, true);
  var wo = window.open;   // booking and taxi forms open WhatsApp with window.open
  window.open = function (u) {
    if (typeof u === "string" && u.indexOf("wa.me/") > -1) send("whatsapp-booking-form", page, true);
    return wo.apply(window, arguments);
  };
})();

// Rampify (cookie-free): count booking actions as conversions.
// WhatsApp links -> "booking_whatsapp"; the booking and taxi forms' send buttons -> "booking".
(function () {
  function conv(label) { try { if (window.rampify && window.rampify.trackConversion) window.rampify.trackConversion({ label: label }); } catch (e) {} }
  document.addEventListener("click", function (e) {
    if (!e.target || !e.target.closest) return;
    if (e.target.closest(".bk-again, #tbSend")) { conv("booking"); return; }
    var w = e.target.closest('a[href*="wa.me/"]');
    if (w) conv(w.closest(".hero") ? "booking_whatsapp_hero" : w.closest(".cta-top") ? "booking_whatsapp_guide" : "booking_whatsapp");
  }, true);
})();
