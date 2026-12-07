/* MantaAlam friends & family coupon
   Code format: NAME-EEERRC
     NAME = guest first name (A–Z, 2–8 letters)
     EEE  = expiry date (days since 2026-01-01, base 32)
     RR   = random
     C    = check character
   Discount by number of paying guests (adults + children 5–11):
     3–4 → 10 %, 5 → 15 %, 6+ → 20 %.
   MANTA-… codes come from the website welcome offer (exit.js): a flat 10 %.
   The final price is always confirmed by Meko on WhatsApp. */
(function () {
  "use strict";
  var A = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ", EPOCH = Date.UTC(2026, 0, 1), DAY = 864e5;
  function tier(n) { return n >= 6 ? 20 : n >= 5 ? 15 : n >= 3 ? 10 : 0; }
  function chk(body) { var h = 7; for (var i = 0; i < body.length; i++) h = (h * 131 + body.charCodeAt(i)) % 1000003; return A.charAt(h % 32); }
  function parse(raw) {
    var c = String(raw || "").toUpperCase().replace(/\s+/g, "").replace(/[‐-―−]/g, "-");
    var m = /^([A-Z]{2,8})-([2-9A-HJ-NP-Z]{6})$/.exec(c);
    if (!m) return { ok: false, code: c };
    var t = m[2], body = m[1] + "-" + t.slice(0, 5);
    if (chk(body) !== t.charAt(5)) return { ok: false, code: c };
    var d = A.indexOf(t.charAt(0)) * 1024 + A.indexOf(t.charAt(1)) * 32 + A.indexOf(t.charAt(2));
    var exp = new Date(EPOCH + d * DAY);
    var today = new Date(), t0 = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
    return { ok: true, code: c, exp: exp, expired: t0 > exp.getTime(), welcome: m[1] === "MANTA" };
  }

  var S = {
    en: { wok: "✓ Welcome discount −10% · valid until {d}.", lab: "Coupon code (optional)", ph: "e.g. ANNA-K4Q7MX", tiers: "3–4 people −10% · 5 people −15% · 6+ people −20%", ok: "✓ Valid until {d}.", now: "With {n} people: −{p}%.", few: "From 3 people you get −10%.", bad: "This code doesn't look right. Check it or leave the field empty.", exp: "This code expired on {d}.", cp: "Coupon", loc: "en-GB",
          teaser: "🎁 After your trip, Meko sends you a code for friends & family: 3+ people −10%, 5 people −15%, 6+ people −20%." },
    de: { wok: "✓ Willkommensrabatt −10 % · gültig bis {d}.", lab: "Gutscheincode (optional)", ph: "z. B. ANNA-K4Q7MX", tiers: "3–4 Personen −10 % · 5 Personen −15 % · ab 6 Personen −20 %", ok: "✓ Gültig bis {d}.", now: "Mit {n} Personen: −{p} %.", few: "Ab 3 Personen gibt es −10 %.", bad: "Dieser Code scheint nicht zu stimmen. Bitte prüfen oder das Feld leer lassen.", exp: "Dieser Code ist am {d} abgelaufen.", cp: "Gutschein", loc: "de-DE",
          teaser: "🎁 Nach Ihrem Ausflug schickt Ihnen Meko einen Code für Freunde und Familie: ab 3 Personen −10 %, 5 Personen −15 %, ab 6 Personen −20 %." },
    it: { wok: "✓ Sconto di benvenuto −10% · valido fino al {d}.", lab: "Codice coupon (facoltativo)", ph: "es. ANNA-K4Q7MX", tiers: "3–4 persone −10% · 5 persone −15% · 6+ persone −20%", ok: "✓ Valido fino al {d}.", now: "Con {n} persone: −{p}%.", few: "Da 3 persone hai −10%.", bad: "Questo codice non sembra corretto. Controllalo o lascia il campo vuoto.", exp: "Questo codice è scaduto il {d}.", cp: "Coupon", loc: "it-IT",
          teaser: "🎁 Dopo la gita, Meko ti manda un codice per amici e famiglia: da 3 persone −10%, 5 persone −15%, da 6 persone −20%." },
    pl: { wok: "✓ Rabat powitalny −10% · ważny do {d}.", lab: "Kod rabatowy (opcjonalnie)", ph: "np. ANNA-K4Q7MX", tiers: "3–4 osoby −10% · 5 osób −15% · 6+ osób −20%", ok: "✓ Ważny do {d}.", now: "Liczba osób: {n} → −{p}%.", few: "Od 3 osób rabat −10%.", bad: "Ten kod wygląda na błędny. Sprawdź go lub zostaw pole puste.", exp: "Ten kod wygasł {d}.", cp: "Kupon", loc: "pl-PL",
          teaser: "🎁 Po wycieczce Meko wyśle Ci kod dla znajomych i rodziny: od 3 osób −10%, 5 osób −15%, od 6 osób −20%." },
    cs: { wok: "✓ Uvítací sleva −10 % · platí do {d}.", lab: "Slevový kód (nepovinné)", ph: "např. ANNA-K4Q7MX", tiers: "3–4 osoby −10 % · 5 osob −15 % · 6+ osob −20 %", ok: "✓ Platí do {d}.", now: "Počet osob: {n} → −{p} %.", few: "Od 3 osob sleva −10 %.", bad: "Tento kód nevypadá správně. Zkontrolujte ho nebo nechte pole prázdné.", exp: "Platnost kódu skončila {d}.", cp: "Kupon", loc: "cs-CZ",
          teaser: "🎁 Po výletě vám Meko pošle kód pro přátele a rodinu: od 3 osob −10 %, 5 osob −15 %, od 6 osob −20 %." },
    fr: { wok: "✓ Remise de bienvenue −10 % · valable jusqu'au {d}.", lab: "Code promo (facultatif)", ph: "ex. ANNA-K4Q7MX", tiers: "3–4 personnes −10 % · 5 personnes −15 % · 6+ personnes −20 %", ok: "✓ Valable jusqu'au {d}.", now: "Avec {n} personnes : −{p} %.", few: "Dès 3 personnes : −10 %.", bad: "Ce code ne semble pas correct. Vérifiez-le ou laissez le champ vide.", exp: "Ce code a expiré le {d}.", cp: "Code promo", loc: "fr-FR",
          teaser: "🎁 Après votre excursion, Meko vous envoie un code pour vos amis et votre famille : dès 3 personnes −10 %, 5 personnes −15 %, dès 6 personnes −20 %." },
    nl: { wok: "✓ Welkomstkorting −10% · geldig tot {d}.", lab: "Kortingscode (optioneel)", ph: "bijv. ANNA-K4Q7MX", tiers: "3–4 personen −10% · 5 personen −15% · 6+ personen −20%", ok: "✓ Geldig tot {d}.", now: "Met {n} personen: −{p}%.", few: "Vanaf 3 personen: −10%.", bad: "Deze code lijkt niet te kloppen. Controleer hem of laat het veld leeg.", exp: "Deze code is verlopen op {d}.", cp: "Kortingscode", loc: "nl-NL",
          teaser: "🎁 Na je uitstapje stuurt Meko je een code voor vrienden en familie: vanaf 3 personen −10%, 5 personen −15%, vanaf 6 personen −20%." }
  };
  var L = S[document.documentElement.lang] || S.en;
  function fd(d) { try { return new Intl.DateTimeFormat(L.loc, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(d); } catch (e) { return d.toISOString().slice(0, 10); } }
  function pax() {
    var a = document.getElementById("bkAd"), k = document.getElementById("bkKid");
    return (a ? +a.value || 0 : 0) + (k ? +k.value || 0 : 0);
  }

  var form = document.getElementById("bkForm");
  if (!form) return;
  var note = document.getElementById("bkNote"), anchor = note ? note.closest("label") : null, grid = form.querySelector(".bk-grid");
  if (!grid) return;

  var st = document.createElement("style");
  st.textContent = ".bk-cp input{text-transform:uppercase;letter-spacing:.04em}.bk-cp input::placeholder{text-transform:none;letter-spacing:0}.bk-cpm{display:block;font-size:.85rem;margin-top:6px;color:var(--muted,#56687A);line-height:1.4}" +
    ".bk-cpm.ok{color:#15803D;font-weight:600}.bk-cpm.err{color:#B42318;font-weight:600}.bk-teaser{margin:14px 0 0;padding:12px 14px;border-radius:12px;background:#FFF7E8;border:1px dashed #E9B86A;font-size:.92rem;line-height:1.45}";
  document.head.appendChild(st);

  var lab = document.createElement("label");
  lab.className = "bk-f bk-wide bk-cp";
  lab.innerHTML = "<span></span><input id=\"bkCoupon\" maxlength=\"20\" autocomplete=\"off\" autocapitalize=\"characters\" spellcheck=\"false\"><small class=\"bk-cpm\" id=\"bkCpMsg\" aria-live=\"polite\"></small>";
  lab.firstChild.textContent = L.lab;
  var inp = lab.querySelector("input"), msg = lab.querySelector("small");
  inp.placeholder = L.ph;
  grid.insertBefore(lab, anchor);

  function check() {
    var raw = inp.value.trim();
    inp.setCustomValidity("");
    msg.className = "bk-cpm";
    if (!raw) { msg.textContent = L.tiers; return null; }
    var r = parse(raw);
    if (!r.ok) { msg.className = "bk-cpm err"; msg.textContent = L.bad; inp.setCustomValidity(L.bad); return null; }
    if (r.expired) { var t = L.exp.replace("{d}", fd(r.exp)); msg.className = "bk-cpm err"; msg.textContent = t; inp.setCustomValidity(t); return null; }
    var n = pax(), p = r.welcome ? 10 : tier(n);
    msg.className = "bk-cpm ok";
    msg.textContent = r.welcome ? L.wok.replace("{d}", fd(r.exp)) : L.ok.replace("{d}", fd(r.exp)) + " " + (p ? L.now.replace("{n}", n).replace("{p}", p) : L.few) + " (" + L.tiers + ")";
    return { code: r.code, pct: p, n: n };
  }
  inp.addEventListener("input", check);
  inp.addEventListener("blur", function () { var r = parse(inp.value); if (r.ok) inp.value = r.code; check(); });
  ["bkAd", "bkKid"].forEach(function (id) { var e = document.getElementById(id); if (e) e.addEventListener("input", check); });

  try {
    var qs = new URLSearchParams(location.search), qc = qs.get("c") || qs.get("coupon");
    if (qc) { inp.value = qc.toUpperCase().slice(0, 20); }
  } catch (e) {}
  check();

  // Used by the booking script when the guest reviews the booking
  window.maCoupon = {
    calc: function (n, sum) {
      var r = check();
      if (!r) return null;
      var off = Math.round(sum * r.pct) / 100;
      return { code: r.code, pct: r.pct, off: off, label: L.cp + (r.pct ? " −" + r.pct + "%" : ""), hint: r.pct ? "−" + r.pct + "%" : "" };
    }
  };

  // After the review card shows: tell the guest about the friends code
  var done = document.getElementById("bkDone");
  if (done && !done.querySelector(".bk-teaser")) {
    var tz = document.createElement("p");
    tz.className = "bk-teaser";
    tz.textContent = L.teaser;
    var ref = done.querySelector(".bk-ref");
    done.insertBefore(tz, ref ? ref.nextSibling : null);
  }
})();
