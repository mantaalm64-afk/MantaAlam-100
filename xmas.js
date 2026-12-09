/* MantaAlam Christmas magic: snow, Santa's sleigh, balloons and lights.
   Runs only from 1 Dec to 8 Jan (Cairo time). Visitors can switch it off (❄ button).
   Nothing here blocks clicks; it pauses when the tab is hidden and stays still
   for people who prefer reduced motion. Force it on for testing with ?xmas=1 */
(function () {
  "use strict";
  var force = /[?&]xmas=1\b/.test(location.search);
  var day;
  try { day = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo" }).format(new Date()).slice(5); }
  catch (e) { day = new Date().toISOString().slice(5, 10); }
  var inSeason = day >= "12-01" || day <= "01-08";
  if (!inSeason && !force) return;

  var KEY = "ma_xmas_off", off = false;
  try { off = localStorage.getItem(KEY) === "1"; } catch (e) {}
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var doc = document, body = doc.body, W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 2);
  var small = window.innerWidth < 700;

  var css =
    ".xm-cv{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:45}" +
    ".xm-santa{position:fixed;left:0;top:0;width:230px;height:auto;pointer-events:none;z-index:46;will-change:transform;filter:drop-shadow(0 6px 10px rgba(12,44,66,.25))}" +
    ".xm-bal{position:fixed;left:0;top:0;pointer-events:none;z-index:44;will-change:transform}" +
    ".xm-lights{position:absolute;left:0;right:0;bottom:-15px;height:18px;pointer-events:none;overflow:hidden;z-index:1}" +
    ".xm-lights svg{display:block;width:100%;height:18px}" +
    ".xm-b{animation:xmTw 2.4s ease-in-out infinite}" +
    "@keyframes xmTw{0%,100%{opacity:1}50%{opacity:.35}}" +
    ".xm-tg{position:fixed;left:12px;bottom:18px;z-index:61;width:40px;height:40px;border-radius:50%;border:1px solid #CFE3F1;background:rgba(255,255,255,.92);color:#2F7FB5;font-size:20px;line-height:1;cursor:pointer;box-shadow:0 4px 14px rgba(12,44,66,.18);display:flex;align-items:center;justify-content:center}" +
    ".xm-tg.off{color:#9AA8B4;text-decoration:line-through}" +
    "@media(max-width:899px){.xm-tg{bottom:calc(84px + env(safe-area-inset-bottom,0px));width:36px;height:36px;font-size:18px}.xm-santa{width:170px}}" +
    "@media(prefers-reduced-motion:reduce){.xm-b{animation:none}}";
  var st = doc.createElement("style"); st.textContent = css; doc.head.appendChild(st);

  /* ---------- twinkling lights under the header ---------- */
  var lights = null;
  function buildLights() {
    var hdr = doc.querySelector("header");
    if (!hdr) return;
    var w = Math.max(320, hdr.clientWidth), gap = small ? 30 : 36, n = Math.ceil(w / gap) + 1;
    var cols = ["#E53935", "#F9A825", "#2E7D32", "#1E88E5", "#EC407A"];
    var s = '<svg viewBox="0 0 ' + w + ' 18" preserveAspectRatio="none" aria-hidden="true"><path d="M0 2';
    for (var i = 0; i < n; i++) s += " Q" + (i * gap + gap / 2) + " 9 " + ((i + 1) * gap) + " 2";
    s += '" fill="none" stroke="#3E4C59" stroke-width="1.2" opacity=".55"/>';
    for (var j = 0; j < n; j++) {
      var x = j * gap + gap / 2, c = cols[j % cols.length];
      s += '<g class="xm-b" style="animation-delay:' + ((j * 0.37) % 2.4).toFixed(2) + 's"><rect x="' + (x - 1.6) + '" y="5" width="3.2" height="3" fill="#5A6875"/>' +
        '<ellipse cx="' + x + '" cy="11.5" rx="3.4" ry="4.6" fill="' + c + '"/><ellipse cx="' + (x - 1) + '" cy="10" rx="1" ry="1.6" fill="#fff" opacity=".7"/></g>';
    }
    lights = doc.createElement("div"); lights.className = "xm-lights"; lights.innerHTML = s + "</svg>";
    hdr.appendChild(lights);
  }

  /* ---------- snow + sparkle canvas ---------- */
  var cv, cx, flakes = [], sparks = [], sprites = [];
  function sprite(kind, r) {
    var c = doc.createElement("canvas"), s = Math.ceil(r * 2 + 4) * DPR; c.width = c.height = s;
    var g = c.getContext("2d"); g.scale(DPR, DPR); var m = r + 2;
    if (kind === 0) {
      var gr = g.createRadialGradient(m, m, 0, m, m, r);
      gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(.55, "rgba(235,245,252,.95)"); gr.addColorStop(1, "rgba(150,195,228,0)");
      g.fillStyle = gr; g.beginPath(); g.arc(m, m, r, 0, 6.283); g.fill();
      g.strokeStyle = "rgba(120,170,210,.45)"; g.lineWidth = .6; g.beginPath(); g.arc(m, m, r * .55, 0, 6.283); g.stroke();
    } else {
      g.strokeStyle = "rgba(125,180,220,.95)"; g.lineWidth = Math.max(1, r / 6); g.lineCap = "round";
      for (var k = 0; k < 6; k++) {
        var a = k * Math.PI / 3, ex = m + Math.cos(a) * r, ey = m + Math.sin(a) * r;
        g.beginPath(); g.moveTo(m, m); g.lineTo(ex, ey); g.stroke();
        var bx = m + Math.cos(a) * r * .6, by = m + Math.sin(a) * r * .6;
        for (var q = -1; q <= 1; q += 2) {
          var b = a + q * .7; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + Math.cos(b) * r * .32, by + Math.sin(b) * r * .32); g.stroke();
        }
      }
    }
    return c;
  }
  function size() {
    W = window.innerWidth; H = window.innerHeight;
    if (cv) { cv.width = W * DPR; cv.height = H * DPR; cx.setTransform(DPR, 0, 0, DPR, 0, 0); }
  }
  function newFlake(top) {
    var crystal = Math.random() < .28, r = crystal ? 5 + Math.random() * 5 : 1.6 + Math.random() * 3;
    return { x: Math.random() * W, y: top ? -12 : Math.random() * H, r: r, c: crystal,
      vy: (crystal ? .35 : .45) + r * .09 + Math.random() * .35, ph: Math.random() * 6.28, sw: .3 + Math.random() * .7,
      rot: Math.random() * 6.28, vr: (Math.random() - .5) * .02, s: crystal ? (r > 7.5 ? 3 : 2) : (r > 3.4 ? 1 : 0) };
  }

  /* ---------- Santa's sleigh ---------- */
  var SANTA = '<svg viewBox="0 0 270 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    // reins
    '<path d="M84 50 Q150 70 196 58 M84 50 Q170 64 246 50" fill="none" stroke="#8D6E63" stroke-width="1.6"/>' +
    // reindeer (back one)
    '<g transform="translate(150 0)"><ellipse cx="30" cy="64" rx="21" ry="9" fill="#8D5A3B"/><path d="M44 60 L52 46" stroke="#8D5A3B" stroke-width="7" stroke-linecap="round"/>' +
    '<ellipse cx="57" cy="44" rx="8.5" ry="6" fill="#8D5A3B"/><path d="M53 38 l-3 -10 m3 10 l3 -9 m-6 1 l-4 -3 m7 2 l4 -4" stroke="#5D4037" stroke-width="2" fill="none" stroke-linecap="round"/>' +
    '<circle cx="59" cy="42" r="1.2" fill="#1b1b1b"/><circle cx="65" cy="45" r="2.2" fill="#3E2723"/>' +
    '<path d="M16 70 l-8 12 M24 71 l-2 14 M38 71 l8 12 M45 69 l12 8" stroke="#6D4C41" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M10 62 l-7 -3" stroke="#EFEBE9" stroke-width="3" stroke-linecap="round"/></g>' +
    // reindeer (front, red nose)
    '<g transform="translate(198 -14)"><ellipse cx="30" cy="64" rx="21" ry="9" fill="#9C6644"/><path d="M44 60 L52 46" stroke="#9C6644" stroke-width="7" stroke-linecap="round"/>' +
    '<ellipse cx="57" cy="44" rx="8.5" ry="6" fill="#9C6644"/><path d="M53 38 l-3 -10 m3 10 l3 -9 m-6 1 l-4 -3 m7 2 l4 -4" stroke="#5D4037" stroke-width="2" fill="none" stroke-linecap="round"/>' +
    '<circle cx="59" cy="42" r="1.2" fill="#1b1b1b"/><circle cx="66" cy="45" r="5" fill="#FF5252" opacity=".35"/><circle cx="66" cy="45" r="2.8" fill="#E53935"/>' +
    '<path d="M16 70 l-8 12 M24 71 l-2 14 M38 71 l8 12 M45 69 l12 8" stroke="#6D4C41" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M10 62 l-7 -3" stroke="#EFEBE9" stroke-width="3" stroke-linecap="round"/></g>' +
    // sack
    '<path d="M14 52 q-4 -26 16 -30 q20 4 14 30 z" fill="#2E7D32"/><path d="M22 24 q8 -6 16 0" stroke="#F9A825" stroke-width="3" fill="none"/>' +
    '<rect x="20" y="30" width="9" height="9" rx="1.5" fill="#E53935"/><rect x="31" y="34" width="8" height="8" rx="1.5" fill="#F9A825"/>' +
    // Santa
    '<circle cx="66" cy="44" r="15" fill="#D32F2F"/><rect x="52" y="45" width="28" height="5" fill="#3E2723"/><rect x="63" y="44.5" width="6" height="6" fill="#F9A825"/>' +
    '<path d="M74 40 q10 2 12 9" stroke="#D32F2F" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="86" cy="50" r="3" fill="#fff"/>' +
    '<circle cx="66" cy="24" r="9" fill="#F5C9A5"/><path d="M56 25 q10 18 20 0 q-2 12 -10 13 q-8 -1 -10 -13z" fill="#fff"/>' +
    '<circle cx="69" cy="22" r="1.1" fill="#3b2a20"/><circle cx="72" cy="25" r="1.6" fill="#E8998D"/>' +
    '<path d="M57 20 q6 -16 22 -8 l-2 6 z" fill="#D32F2F"/><rect x="56" y="17" width="20" height="5" rx="2.5" fill="#fff"/><circle cx="80" cy="12" r="3.2" fill="#fff"/>' +
    // sleigh
    '<path d="M8 54 H96 q12 0 12 12 v2 q0 10 -10 10 H34 q-22 0 -26 -24 z" fill="#C62828"/>' +
    '<path d="M8 54 H96 q12 0 12 12" fill="none" stroke="#F9A825" stroke-width="3"/>' +
    '<path d="M30 70 q8 -8 16 0 q8 -8 16 0 q8 -8 16 0" fill="none" stroke="#F9A825" stroke-width="2"/>' +
    '<path d="M24 78 v8 M90 78 v8" stroke="#B8860B" stroke-width="3"/>' +
    '<path d="M4 88 H104 q16 0 16 -14" fill="none" stroke="#E8B64A" stroke-width="4" stroke-linecap="round"/>' +
    "</svg>";
  var santa = null, sx = 0, sy = 0, sBase = 0, sT = 0, sOn = false, sNext = 0;

  /* ---------- balloons ---------- */
  var COLS = [["#E53935", "#FF8A80"], ["#F9A825", "#FFE082"], ["#2E7D32", "#A5D6A7"], ["#1E9E93", "#9FE3DC"], ["#C2185B", "#F48FB1"]];
  var balloons = [], bNext = 0;
  function balloonEl(ci) {
    var c = COLS[ci], d = doc.createElement("div"), w = small ? 30 + Math.random() * 10 : 36 + Math.random() * 14;
    d.className = "xm-bal"; d.style.width = w + "px";
    d.innerHTML = '<svg viewBox="0 0 40 80" aria-hidden="true"><path d="M20 47 q-3 10 2 17 q4 6 -1 14" fill="none" stroke="#7A8794" stroke-width="1"/>' +
      '<ellipse cx="20" cy="22" rx="16" ry="20" fill="' + c[0] + '"/><path d="M17 42 h6 l-3 5 z" fill="' + c[0] + '"/>' +
      '<ellipse cx="13" cy="14" rx="4" ry="7" fill="' + c[1] + '" opacity=".75" transform="rotate(-20 13 14)"/></svg>';
    return { el: d, w: w };
  }

  var raf = 0, last = 0, running = false;
  function frame(t) {
    raf = requestAnimationFrame(frame);
    var dt = last ? Math.min((t - last) / 16.67, 3) : 1; last = t;
    cx.clearRect(0, 0, W, H);
    // snow
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.ph += .012 * dt; f.y += f.vy * dt; f.x += Math.sin(f.ph) * f.sw * .5 * dt; f.rot += f.vr * dt;
      if (f.y > H + 12) { flakes[i] = newFlake(true); continue; }
      var sp = sprites[f.s], sz = sp.width / DPR;
      if (f.c) { cx.save(); cx.translate(f.x, f.y); cx.rotate(f.rot); cx.drawImage(sp, -sz / 2, -sz / 2, sz, sz); cx.restore(); }
      else cx.drawImage(sp, f.x - sz / 2, f.y - sz / 2, sz, sz);
    }
    // Santa
    if (!sOn && t > sNext) { sOn = true; sT = 0; sBase = (small ? 70 : 90) + Math.random() * Math.max(40, H * .25); santa.style.display = "block"; }
    if (sOn) {
      sT += dt; var dur = small ? 520 : 760, p = sT / dur, sw = santa.offsetWidth || 230;
      sx = -sw - 20 + p * (W + sw + 40); sy = sBase + Math.sin(p * 9) * 16 - p * 30;
      santa.style.transform = "translate(" + sx.toFixed(1) + "px," + sy.toFixed(1) + "px) rotate(" + (Math.cos(p * 9) * 3 - 2).toFixed(2) + "deg)";
      if (Math.random() < .7 * dt) sparks.push({ x: sx + sw * .05, y: sy + sw * .33 + (Math.random() - .5) * 14, l: 1, v: Math.random() * .6 });
      if (p >= 1) { sOn = false; santa.style.display = "none"; sNext = t + 22000 + Math.random() * 18000; }
    }
    for (var k = sparks.length - 1; k >= 0; k--) {
      var s = sparks[k]; s.l -= .018 * dt; s.y += s.v * dt;
      if (s.l <= 0) { sparks.splice(k, 1); continue; }
      cx.globalAlpha = s.l; cx.fillStyle = k % 3 ? "#F9C74F" : "#FFFFFF";
      var r = 1.2 + s.l * 2.2; cx.beginPath();
      cx.moveTo(s.x, s.y - r * 1.8); cx.lineTo(s.x + r * .45, s.y - r * .45); cx.lineTo(s.x + r * 1.8, s.y); cx.lineTo(s.x + r * .45, s.y + r * .45);
      cx.lineTo(s.x, s.y + r * 1.8); cx.lineTo(s.x - r * .45, s.y + r * .45); cx.lineTo(s.x - r * 1.8, s.y); cx.lineTo(s.x - r * .45, s.y - r * .45); cx.fill();
    }
    cx.globalAlpha = 1;
    // balloons
    if (t > bNext && balloons.length < (small ? 3 : 5)) {
      var b = balloonEl(Math.floor(Math.random() * COLS.length));
      b.x = Math.random() * (W - b.w); b.y = H + 20; b.v = .55 + Math.random() * .45; b.ph = Math.random() * 6.28;
      body.appendChild(b.el); balloons.push(b); bNext = t + 4500 + Math.random() * 5000;
    }
    for (var j = balloons.length - 1; j >= 0; j--) {
      var o = balloons[j]; o.y -= o.v * dt; o.ph += .02 * dt;
      if (o.y < -o.w * 2.2) { o.el.remove(); balloons.splice(j, 1); continue; }
      o.el.style.transform = "translate(" + (o.x + Math.sin(o.ph) * 14).toFixed(1) + "px," + o.y.toFixed(1) + "px) rotate(" + (Math.sin(o.ph) * 6).toFixed(1) + "deg)";
    }
  }
  function start() {
    if (running || still) return;
    if (!cv) {
      cv = doc.createElement("canvas"); cv.className = "xm-cv"; cv.setAttribute("aria-hidden", "true"); cx = cv.getContext("2d");
      body.appendChild(cv); size();
      sprites = [sprite(0, 2.6), sprite(0, 4.4), sprite(1, 6.5), sprite(1, 9.5)];
      var n = Math.round(Math.min(small ? 55 : 120, W / (small ? 7 : 11)));
      for (var i = 0; i < n; i++) flakes.push(newFlake(false));
      santa = doc.createElement("div"); santa.className = "xm-santa"; santa.style.display = "none"; santa.innerHTML = SANTA; body.appendChild(santa);
    }
    cv.style.display = "block"; running = true; last = 0;
    var now = performance.now(); if (!sNext) sNext = now + 2500; bNext = now + 1200;
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    running = false; cancelAnimationFrame(raf);
    if (cv) { cv.style.display = "none"; }
    if (santa) { santa.style.display = "none"; sOn = false; }
    balloons.forEach(function (b) { b.el.remove(); }); balloons = []; sparks = [];
  }

  /* ---------- on/off button ---------- */
  var tg = doc.createElement("button");
  tg.type = "button"; tg.className = "xm-tg"; tg.textContent = "❄";
  function label() { tg.classList.toggle("off", off); tg.setAttribute("aria-label", off ? "Turn Christmas effects on" : "Turn Christmas effects off"); tg.title = tg.getAttribute("aria-label"); }
  tg.onclick = function () {
    off = !off; try { localStorage.setItem(KEY, off ? "1" : "0"); } catch (e) {}
    label();
    if (off) { stop(); if (lights) lights.style.display = "none"; }
    else { if (lights) lights.style.display = ""; else buildLights(); start(); }
  };
  label(); body.appendChild(tg);

  if (!off) { buildLights(); start(); }
  window.addEventListener("resize", function () { small = window.innerWidth < 700; size(); }, { passive: true });
  doc.addEventListener("visibilitychange", function () { if (doc.hidden) stop(); else if (!off) start(); });
})();
