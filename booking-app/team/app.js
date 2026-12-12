(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} },
  };
  var state = { token: store.get("ma_token"), name: store.get("ma_name"), role: store.get("ma_role"), view: "upcoming", data: null, open: {} };

  var ERR = {
    wrong: "الاسم أو الرقم السري غلط", locked: "محاولات كتير غلط. استنى ربع ساعة وجرب تاني",
    pin: "الرقم السري لازم يكون من 4 لـ 8 أرقام", name: "اكتب الاسم", name_taken: "الاسم ده موجود قبل كده",
    already_setup: "الحساب الأساسي متعمل قبل كده. سجّل دخول", owner_only: "صاحب الشغل بس اللي يقدر يعمل كده",
    not_found: "الحجز ده مش موجود (يمكن اتمسح)", no_db: "قاعدة البيانات مش متوصلة بالتطبيق لسه (خطوة الربط DB في Cloudflare)", net: "مفيش نت أو السيرفر مش بيرد",
  };
  function errText(code) { return ERR[code] || ("حصلت مشكلة (" + code + ")"); }

  function api(path, opts) {
    opts = opts || {};
    var h = { "Content-Type": "application/json" };
    if (state.token) h.Authorization = "Bearer " + state.token;
    return fetch(path, { method: opts.method || (opts.body ? "POST" : "GET"), headers: h, body: opts.body ? JSON.stringify(opts.body) : undefined })
      .catch(function () { throw { code: "net" }; })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (d) {
          if (r.status === 401 && path !== "/api/login") { logout(true); }
          if (!r.ok) throw { code: d.error || ("http_" + r.status) };
          return d;
        });
      });
  }
  function toast(t) {
    var el = $("#toast"); el.textContent = t; el.hidden = false;
    clearTimeout(toast.t); toast.t = setTimeout(function () { el.hidden = true; }, 2600);
  }
  function show(id) {
    ["#vSetup", "#vLogin", "#vMain", "#vTeam"].forEach(function (v) { $(v).hidden = v !== id; });
    var inApp = id === "#vMain" || id === "#vTeam";
    $("#btnMenu").hidden = !inApp; $("#btnRefresh").hidden = id !== "#vMain";
    $("#who").textContent = inApp && state.name ? state.name : "";
  }
  function formErr(form, code) { var p = $(".err", form); p.textContent = code ? errText(code) : ""; p.hidden = !code; }
  function setSession(d) {
    state.token = d.token; state.name = d.name; state.role = d.role;
    store.set("ma_token", d.token); store.set("ma_name", d.name); store.set("ma_role", d.role);
  }
  function logout(silent) {
    if (state.token && !silent) api("/api/logout", { method: "POST", body: {} }).catch(function () {});
    state.token = null; store.set("ma_token", null); store.set("ma_name", null); store.set("ma_role", null);
    start();
  }

  // ---------- dates & text ----------
  var MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  var DAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  function dayLabel(d, today) {
    var p = d.split("-"), dt = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
    var t = today.split("-"), td = Date.UTC(+t[0], +t[1] - 1, +t[2]);
    var diff = Math.round((dt - td) / 864e5);
    var base = DAYS[dt.getUTCDay()] + " " + (+p[2]) + " " + MONTHS[+p[1] - 1];
    return { tag: diff === 0 ? "النهارده" : diff === 1 ? "بكرة" : diff < 0 ? "فات" : "بعد " + diff + " يوم", text: base };
  }
  var FLAGS = { en: "🇬🇧", de: "🇩🇪", pl: "🇵🇱", it: "🇮🇹", cs: "🇨🇿", fr: "🇫🇷", nl: "🇳🇱", ru: "🇷🇺", uk: "🇺🇦" };
  var EMO = { snorkel: "🐢", luxor: "🏛️", "luxor-private": "🏛️", cairo: "🐪", "cairo-road": "🚐", aswan: "⛵", hurghada: "🏙️", quseir: "🕌", "luli-qulaan": "🏝️", fishing: "🎣" };
  var STATUS = { "new": "جديد", confirmed: "متأكد", cancelled: "ملغي" };
  var SWIM = { "confident": "عوم كويس", "OK": "متوسط", "not strong": "ضعيف" };

  // Confirmation message for the guest, in their language. {name} {trip} {date} {n} {ref}
  var CONFIRM = {
    en: "Hi {name}! ✅ Your MantaAlam booking is confirmed: {trip}, {date}, {n} guests. We'll send your pickup time the evening before. Ref {ref}. See you soon! 🐢",
    de: "Hallo {name}! ✅ Deine MantaAlam-Buchung ist bestätigt: {trip}, {date}, {n} Personen. Die Abholzeit schicken wir dir am Vorabend. Ref {ref}. Bis bald! 🐢",
    pl: "Cześć {name}! ✅ Twoja rezerwacja w MantaAlam jest potwierdzona: {trip}, {date}, liczba osób: {n}. Godzinę odbioru z hotelu wyślemy wieczorem dzień wcześniej. Ref {ref}. Do zobaczenia! 🐢",
    it: "Ciao {name}! ✅ La tua prenotazione MantaAlam è confermata: {trip}, {date}, {n} persone. L'orario del pick-up te lo mandiamo la sera prima. Rif. {ref}. A presto! 🐢",
    cs: "Dobrý den, {name}! ✅ Vaše rezervace u MantaAlam je potvrzená: {trip}, {date}, počet osob: {n}. Čas vyzvednutí na hotelu pošleme večer předem. Ref {ref}. Těšíme se! 🐢",
    fr: "Bonjour {name} ! ✅ Votre réservation MantaAlam est confirmée : {trip}, {date}, {n} personnes. Nous vous enverrons l'heure de prise en charge la veille au soir. Réf. {ref}. À bientôt ! 🐢",
    nl: "Hoi {name}! ✅ Je boeking bij MantaAlam is bevestigd: {trip}, {date}, {n} personen. De ophaaltijd sturen we je de avond ervoor. Ref {ref}. Tot snel! 🐢",
    ru: "Здравствуйте, {name}! ✅ Ваше бронирование в MantaAlam подтверждено: {trip}, {date}, гостей: {n}. Время трансфера из отеля пришлём накануне вечером. Номер {ref}. До встречи! 🐢",
    uk: "Вітаємо, {name}! ✅ Ваше бронювання в MantaAlam підтверджено: {trip}, {date}, гостей: {n}. Час трансферу з готелю надішлемо напередодні ввечері. Номер {ref}. До зустрічі! 🐢",
  };
  var LOC = { en: "en-GB", de: "de-DE", pl: "pl-PL", it: "it-IT", cs: "cs-CZ", fr: "fr-FR", nl: "nl-NL", ru: "ru-RU", uk: "uk-UA" };
  function guestDate(d, lang) {
    var p = d.split("-");
    try { return new Intl.DateTimeFormat(LOC[lang] || "en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]))); }
    catch (e) { return d; }
  }
  function waNumber(phone) {
    var d = String(phone || "").replace(/[^\d+]/g, "");
    if (d.indexOf("00") === 0) d = d.slice(2);
    return d.replace(/\+/g, "");
  }
  function waLink(b, text) {
    return "https://wa.me/" + waNumber(b.phone) + (text ? "?text=" + encodeURIComponent(text) : "");
  }
  function confirmText(b) {
    var lang = CONFIRM[b.lang] ? b.lang : "en";
    var trip = String(b.trip || "");
    return CONFIRM[lang].replace("{name}", (b.name || "").split(" ")[0]).replace("{trip}", trip)
      .replace("{date}", guestDate(b.date, lang)).replace("{n}", b.adults + b.kids + b.infants).replace("{ref}", b.ref || "");
  }

  // ---------- render ----------
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function people(b) { return b.adults + b.kids + b.infants; }
  function render() {
    var d = state.data; if (!d) return;
    var nc = $("#newCount"); nc.textContent = d.newCount; nc.hidden = !d.newCount;
    var list = d.bookings.slice();
    if (state.view === "new") list = list.filter(function (b) { return b.status === "new"; });
    var box = $("#list"); box.innerHTML = "";
    $("#empty").hidden = list.length > 0;
    var groups = {}, order = [];
    list.forEach(function (b) { if (!groups[b.date]) { groups[b.date] = []; order.push(b.date); } groups[b.date].push(b); });
    order.forEach(function (date) {
      var items = groups[date];
      var live = items.filter(function (b) { return b.status !== "cancelled"; });
      var snork = live.filter(function (b) { return b.trip_id === "snorkel"; }).reduce(function (n, b) { return n + people(b); }, 0);
      var head = document.createElement("div"); head.className = "day";
      var meta = '<div class="day-meta">';
      if (snork) meta += '<span class="chip' + (snork >= d.snorkelMax ? " full" : "") + '">🐢 ' + snork + " من " + d.snorkelMax + "</span>";
      if (live.length) meta += '<button class="chip' + (state.open[date] ? " on" : "") + '" data-pick="' + date + '">🚐 البيك أب</button>';
      meta += "</div>";
      var dl = dayLabel(date, d.today);
      head.innerHTML = '<div><p class="eyebrow">' + esc(dl.tag) + "</p><h3>" + esc(dl.text) + "</h3></div>" + meta;
      box.appendChild(head);
      if (state.open[date]) {
        var byHotel = {};
        live.forEach(function (b) { var k = b.hotel; (byHotel[k] = byHotel[k] || []).push(b); });
        var ul = document.createElement("ul"); ul.className = "pick";
        Object.keys(byHotel).sort().forEach(function (h) {
          var arr = byHotel[h], n = arr.reduce(function (x, b) { return x + people(b); }, 0);
          var li = document.createElement("li");
          li.innerHTML = "<b>🏨 " + esc(h) + "</b> · " + n + " · " + arr.map(function (b) { return esc(b.name) + (b.room ? " (" + esc(b.room) + ")" : "") + (b.status === "new" ? " ⏳" : ""); }).join("، ");
          ul.appendChild(li);
        });
        box.appendChild(ul);
      }
      items.forEach(function (b) { box.appendChild(card(b)); });
    });
    var hl = location.hash.match(/^#b=(\d+)/);
    if (hl) { var el = $("#bk-" + hl[1]); if (el) { el.classList.add("flash"); el.scrollIntoView({ block: "center" }); } history.replaceState(null, "", "/"); }
  }
  function row(k, v, cls) { return "<div" + (cls ? ' class="' + cls + '"' : "") + "><dt>" + k + "</dt><dd>" + v + "</dd></div>"; }
  function card(b) {
    var el = document.createElement("article");
    el.className = "bk st-" + b.status; el.id = "bk-" + b.id;
    var g = b.adults + " كبار" + (b.kids ? " · " + b.kids + " أطفال (5–11)" : "") + (b.infants ? " · " + b.infants + " تحت 5" : "");
    var created = new Date(b.created_at);
    var when = created.toLocaleString("ar-EG", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Africa/Cairo" });
    el.innerHTML =
      '<div class="bk-h"><div class="bk-e">' + (EMO[b.trip_id] || "✨") + '</div><div class="bk-ti"><b>' + esc(b.trip) + "</b><small>" + people(b) + " أفراد · " + esc(b.ref) + "</small></div>" +
      '<span class="badge b-' + b.status + '">' + STATUS[b.status] + "</span></div>" +
      "<dl>" +
      row("الاسم", esc(b.name) + " " + (FLAGS[b.lang] || "")) +
      row("واتساب", '<a href="' + esc(waLink(b)) + '" target="_blank" rel="noopener" dir="ltr">' + esc(b.phone) + "</a>") +
      row("الفندق", esc(b.hotel) + (b.room ? " · غرفة " + esc(b.room) : "")) +
      row("العدد", g) +
      (b.swim ? row("العوم", esc(SWIM[b.swim] || b.swim)) : "") +
      (b.note ? row("ملاحظة", esc(b.note)) : "") +
      (b.total ? row("الإجمالي", esc(b.total) + "<small>بيدفع يوم الرحلة</small>", "tot") : "") +
      "</dl>" +
      '<p class="meta">وصل ' + when + (b.updated_by ? " · آخر تعديل: " + esc(b.updated_by) : "") + "</p>";
    var acts = document.createElement("div"); acts.className = "acts";
    if (b.status === "new") {
      acts.appendChild(btn("✅ تأكيد + رسالة للضيف", "btn btn-book", function () { setStatus(b, "confirmed", true); }));
    }
    if (b.status === "confirmed") {
      var a = document.createElement("a"); a.className = "btn btn-wa"; a.href = waLink(b, confirmText(b)); a.target = "_blank"; a.rel = "noopener";
      a.textContent = "ابعت التأكيد تاني"; acts.appendChild(a);
    }
    var chat = document.createElement("a"); chat.className = "btn btn-line"; chat.href = waLink(b); chat.target = "_blank"; chat.rel = "noopener"; chat.textContent = "💬 كلّم الضيف";
    acts.appendChild(chat);
    if (b.status !== "cancelled") acts.appendChild(btn("إلغاء", "btn btn-line", function () {
      if (confirm("تلغي حجز " + b.name + "؟ هيفضل في القايمة على إنه ملغي.")) setStatus(b, "cancelled");
    }));
    else acts.appendChild(btn("رجّعه جديد", "btn btn-line", function () { setStatus(b, "new"); }));
    el.appendChild(acts);
    if (state.role === "owner") {
      el.appendChild(btn("🗑 مسح نهائي", "del", function () {
        if (!confirm("مسح نهائي لحجز " + b.name + " (" + b.ref + ")؟\nالحجز هيتمسح خالص ومش هينفع يرجع.")) return;
        api("/api/bookings/" + b.id + "/delete", { body: {} }).then(function () { toast("اتمسح نهائي"); load(); })
          .catch(function (e) { toast(errText(e.code)); });
      }));
    }
    return el;
  }
  function btn(t, cls, fn) { var x = document.createElement("button"); x.className = cls; x.textContent = t; x.addEventListener("click", fn); return x; }

  function setStatus(b, status, openWa) {
    var win = null;
    if (openWa) win = window.open(waLink(b, confirmText(b)), "_blank");
    api("/api/bookings/" + b.id + "/status", { body: { status: status } }).then(function () {
      toast(status === "confirmed" ? "اتأكد ✅" : status === "cancelled" ? "اتلغى" : "اتحدّث");
      load();
    }).catch(function (e) { if (win) try { win.close(); } catch (x) {} toast(errText(e.code)); });
  }

  function load() {
    var view = state.view === "new" ? "all" : state.view;
    return api("/api/bookings?view=" + view).then(function (d) {
      state.data = d; render();
      if (navigator.setAppBadge) { d.newCount ? navigator.setAppBadge(d.newCount) : navigator.clearAppBadge(); }
    }).catch(function (e) { if (e.code !== "login") toast(errText(e.code)); });
  }

  // A short sound when a booking arrives while the app is open on screen
  var actx = null;
  function unlockAudio() {
    try { if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === "suspended") actx.resume(); } catch (e) {}
  }
  document.addEventListener("click", unlockAudio, { once: true });
  document.addEventListener("touchstart", unlockAudio, { once: true });
  function chime() {
    try {
      unlockAudio(); if (!actx) return;
      [[880, 0], [1175, 0.16], [1568, 0.32]].forEach(function (n) {
        var o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + n[1];
        o.type = "sine"; o.frequency.value = n[0];
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.35, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
        o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + 0.5);
      });
      if (navigator.vibrate) navigator.vibrate([300, 120, 300]);
    } catch (e) {}
  }

  // ---------- push ----------
  function isIOS() { return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1); }
  function standalone() { return window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true; }
  function pushSupported() { return "serviceWorker" in navigator && "PushManager" in window && "Notification" in window; }
  var pushOk = false; // set only after the server has this device's subscription, in this session
  function updatePushBar() {
    $("#iosHint").hidden = !(isIOS() && !standalone());
    $("#pushBar").hidden = !pushSupported() || pushOk;
  }
  // On every start: if notifications are allowed, make sure the server has this device (re-send it, or make a new one)
  function syncPush() {
    if (!pushSupported() || Notification.permission !== "granted") { pushOk = false; updatePushBar(); return; }
    Promise.all([navigator.serviceWorker.ready, api("/api/vapid")]).then(function (r) {
      var reg = r[0], key = keyBytes(r[1].key);
      return reg.pushManager.getSubscription().then(function (sub) {
        return sub || reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key });
      });
    }).then(function (sub) {
      return api("/api/subscribe", { body: { subscription: sub.toJSON() } });
    }).then(function () { pushOk = true; store.set("ma_sub", "1"); updatePushBar(); })
      .catch(function () { pushOk = false; store.set("ma_sub", null); updatePushBar(); });
  }
  function keyBytes(b64) {
    var s = b64.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "=";
    var bin = atob(s), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function enablePush() {
    if (!pushSupported()) { toast(isIOS() ? "ضيف التطبيق للشاشة الرئيسية الأول وافتحه من هناك" : "المتصفح ده مش بيدعم الإشعارات"); return; }
    Notification.requestPermission().then(function (p) {
      if (p !== "granted") { toast("الإشعارات مقفولة للتطبيق. افتحها من إعدادات الموبايل ← التطبيقات ← MantaAlam ← الإشعارات"); throw { code: "denied" }; }
      return Promise.all([navigator.serviceWorker.ready, api("/api/vapid")]);
    }).then(function (r) {
      var reg = r[0], key = keyBytes(r[1].key);
      return reg.pushManager.getSubscription().then(function (old) {
        if (old) return old.unsubscribe().then(function () { return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key }); });
        return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key });
      });
    }).then(function (sub) {
      return api("/api/subscribe", { body: { subscription: sub.toJSON() } });
    }).then(function () {
      store.set("ma_sub", "1"); pushOk = true; updatePushBar(); toast("الإشعارات اتفعّلت على الجهاز ده 🔔");
    }).catch(function (e) { if (e && e.code && e.code !== "denied") toast(errText(e.code)); });
  }

  // ---------- team ----------
  function loadTeam() {
    api("/api/staff").then(function (d) {
      var ul = $("#staffList"); ul.innerHTML = "";
      d.staff.forEach(function (s) {
        var li = document.createElement("li");
        li.innerHTML = "<span><b>" + esc(s.name) + "</b><small>" + (s.role === "owner" ? "صاحب شغل" : "مرشد") + " · " +
          (s.devices ? "الإشعارات شغالة على " + s.devices + " جهاز" : "الإشعارات لسه متفعّلتش") + "</small></span>";
        if (s.name !== state.name) li.appendChild(btn("حذف", "btn small btn-line", function () {
          if (confirm("تحذف " + s.name + " من الفريق؟ مش هيقدر يدخل التطبيق تاني.")) api("/api/staff/" + s.id + "/delete", { body: {} }).then(loadTeam).catch(function (e) { toast(errText(e.code)); });
        }));
        ul.appendChild(li);
      });
    }).catch(function (e) { toast(errText(e.code)); });
  }
  function showShare(name, pin) {
    var text = "أهلاً " + name + " 👋\nده تطبيق حجوزات MantaAlam:\n" + location.origin + "/\n\nالاسم: " + name + "\nالرقم السري: " + pin +
      "\n\nافتح الرابط من موبايلك، وضيفه للشاشة الرئيسية، وبعد ما تدخل دوس فعّل عشان توصلك الإشعارات.";
    $("#shareText").textContent = text;
    $("#shareWa").href = "https://wa.me/?text=" + encodeURIComponent(text);
    $("#shareBox").hidden = false;
    $("#shareCopy").onclick = function () {
      (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(function () { toast("اتنسخ ✅"); }, function () { toast("انسخها يدوي من المربع"); });
    };
  }

  // ---------- wiring ----------
  $("#fSetup").addEventListener("submit", function (e) {
    e.preventDefault(); var f = e.target; formErr(f);
    api("/api/setup", { body: { name: f.elements.name.value, pin: f.elements.pin.value } }).then(function (d) { setSession(d); start(); })
      .catch(function (x) { formErr(f, x.code); });
  });
  $("#fLogin").addEventListener("submit", function (e) {
    e.preventDefault(); var f = e.target; formErr(f);
    api("/api/login", { body: { name: f.elements.name.value, pin: f.elements.pin.value } }).then(function (d) { setSession(d); start(); })
      .catch(function (x) { formErr(f, x.code); });
  });
  $("#fStaff").addEventListener("submit", function (e) {
    e.preventDefault(); var f = e.target; formErr(f);
    var nm = f.elements.name.value.trim(), pn = f.elements.pin.value;
    api("/api/staff", { body: { name: nm, pin: pn, role: f.elements.role.value } }).then(function () {
      toast("اتضاف ✅"); f.reset(); loadTeam(); showShare(nm, pn);
    }).catch(function (x) { formErr(f, x.code); });
  });
  $$(".tab").forEach(function (t) {
    t.addEventListener("click", function () {
      $$(".tab").forEach(function (x) { x.classList.toggle("on", x === t); });
      state.view = t.getAttribute("data-view"); state.data = null; $("#list").innerHTML = ""; load();
    });
  });
  $("#list").addEventListener("click", function (e) {
    var c = e.target.closest("[data-pick]"); if (!c) return;
    var d = c.getAttribute("data-pick"); state.open[d] = !state.open[d]; render();
  });
  $("#btnPush").addEventListener("click", enablePush);
  $("#mPush").addEventListener("click", function () { $("#menu").hidden = true; enablePush(); });
  $("#btnRefresh").addEventListener("click", function () { load().then(function () { toast("اتحدّث"); }); });
  $("#btnMenu").addEventListener("click", function () { $("#mTeam").hidden = state.role !== "owner"; $("#menu").hidden = false; });
  $("#mClose").addEventListener("click", function () { $("#menu").hidden = true; });
  $("#menu").addEventListener("click", function (e) { if (e.target.id === "menu") $("#menu").hidden = true; });
  $("#mLogout").addEventListener("click", function () { $("#menu").hidden = true; logout(); });
  $("#mTeam").addEventListener("click", function () { $("#menu").hidden = true; $("#shareBox").hidden = true; show("#vTeam"); loadTeam(); });
  $("#mTest").addEventListener("click", function () {
    $("#menu").hidden = true;
    api("/api/test-push", { body: {} }).then(function (r) {
      if (r.sent) { toast("اتبعت لـ " + r.sent + " جهاز 🔔"); return; }
      pushOk = false; store.set("ma_sub", null);
      show("#vMain"); updatePushBar(); window.scrollTo(0, 0);
      toast("الإشعارات مش مفعّلة على أي جهاز. دوس فعّل فوق");
    }).catch(function (e) { toast(errText(e.code)); });
  });
  $$("[data-go=main]").forEach(function (b) { b.addEventListener("click", function () { show("#vMain"); load(); }); });
  document.addEventListener("visibilitychange", function () { if (!document.hidden && state.token && !$("#vMain").hidden) load(); });
  setInterval(function () { if (!document.hidden && state.token && !$("#vMain").hidden) load(); }, 60000);
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js").catch(function () {});
    navigator.serviceWorker.addEventListener("message", function (e) {
      if (e.data && e.data.type === "booking") { chime(); if (e.data.id) toast("🐢 حجز جديد وصل"); load(); }
    });
  }

  function start() {
    if (state.token) { show("#vMain"); updatePushBar(); syncPush(); load(); return; }
    api("/api/status").then(function (d) { show(d.setup ? "#vSetup" : "#vLogin"); })
      .catch(function (e) { show("#vLogin"); formErr($("#fLogin"), e.code); });
  }
  start();
})();
