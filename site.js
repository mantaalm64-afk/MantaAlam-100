/* MantaAlam site script
   >>> After you create your Google Business Profile, paste your review link here: */
var GOOGLE_REVIEW_URL = "https://maps.app.goo.gl/S1Ef3LDHTmreBn1dA";
// Show a "See on Google" link next to "See on Facebook" (set to false to hide it)
var SHOW_GOOGLE_LINK = true;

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
                 ru: "Смотреть в Google", uk: "Переглянути в Google" };
    var gl = document.createElement("a");
    gl.className = "fb-link";
    gl.href = GOOGLE_REVIEW_URL;
    gl.target = "_blank"; gl.rel = "noopener";
    gl.textContent = GTXT[document.documentElement.lang] || GTXT.en;
    fb.style.marginRight = "18px";
    fb.parentNode.insertBefore(gl, fb.nextSibling);
  }

  // Language dropdown navigates to the page in that language
  var sel = document.getElementById("lang");
  if (sel) sel.addEventListener("change", function () {
    try { localStorage.setItem("ma_lang_ok", "1"); } catch (e) {}
    location.href = sel.value;
  });

  // Suggest the visitor's own language (never forces a redirect)
  var MSG = {
    en: "View this page in English", de: "Diese Seite auf Deutsch ansehen",
    it: "Vedi questa pagina in italiano", pl: "Zobacz tę stronę po polsku", cs: "Zobrazit stránku v češtině",
    fr: "Voir cette page en français", nl: "Bekijk deze pagina in het Nederlands",
    ru: "Открыть страницу на русском", uk: "Відкрити сторінку українською"
  };
  var page = document.documentElement.lang;
  var dismissed = false;
  try { dismissed = !!localStorage.getItem("ma_lang_ok"); } catch (e) {}
  var nav = ((navigator.languages && navigator.languages[0]) || navigator.language || "en").slice(0, 2).toLowerCase();
  if (nav === "sk") nav = "cs";
  var alt = document.querySelector('link[rel="alternate"][hreflang="' + nav + '"]');
  if (!dismissed && nav !== page && MSG[nav] && alt) {
    var bar = document.createElement("div");
    bar.className = "lbar";
    bar.innerHTML = '<div class="wrap"><a href="' + alt.href + '">' + MSG[nav] + ' →</a><button type="button" aria-label="Close">×</button></div>';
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
  s.src = "deals.js?v=3"; s.defer = true;
  document.head.appendChild(s);
})();

// Christmas effects (snow, Santa, balloons, lights), loaded after the page is ready
(function () {
  function go() { var s = document.createElement("script"); s.src = "xmas.js?v=7"; document.head.appendChild(s); }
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
    if (e.target.closest('a[href*="wa.me/"]')) conv("booking_whatsapp");
  }, true);
})();
