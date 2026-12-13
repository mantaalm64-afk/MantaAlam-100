/* MantaAlam Christmas magic: snow, Santa's sleigh, balloons and lights.
   Runs only from 1 Dec to 8 Jan (Cairo time). Visitors can switch it off (❄ button).
   Santa's sleigh rises from the bottom and flies straight across on a gentle random
   curve until it leaves the screen, then comes back later on a new path. The reindeer
   gallop, and Santa says "Ho ho ho! Merry Christmas from MantaAlam!" (santa-voice.mp3).
   Browsers only allow sound after the guest has touched the page once, so Santa speaks
   right on that first tap or click anywhere on the page (flying in if he isn't already),
   with no need to find the speaker button, and by himself after that; the 🔊 button mutes it.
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

  var KEY = "ma_xmas_off", MKEY = "ma_xmas_mute", VKEY = "ma_xmas_voice", off = false, muted = false;
  try { off = localStorage.getItem(KEY) === "1"; muted = localStorage.getItem(MKEY) === "1"; } catch (e) {}
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var doc = document, body = doc.body, W = 0, H = 0, DPR = 1;   // snow canvas at 1x: much lighter on phones
  var small = window.innerWidth < 700;
  var lang = (doc.documentElement.lang || "en").slice(0, 2);
  var LOCAL = { de: "Frohe Weihnachten!", it: "Buon Natale!", pl: "Wesołych Świąt!", cs: "Veselé Vánoce!", fr: "Joyeux Noël !", nl: "Vrolijk kerstfeest!", ru: "С Новым годом и Рождеством!", uk: "З Різдвом і Новим роком!" }[lang] || "";

  // the picture is split along this line so the reindeer can gallop on their own (percent of the image)
  var SEAM = "42.9% 0,42.9% 50%,45.5% 52.2%,49.3% 54.4%,49.9% 61%,49.5% 68.6%,51.3% 72.4%,53% 75.6%,53% 100%";
  var css =
    ".xm-cv{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:45}" +
    ".xm-santa{position:fixed;left:0;top:0;width:380px;aspect-ratio:760/526;pointer-events:none;z-index:46;will-change:transform;display:none;" +
    "}" +
    ".xm-santa img{position:absolute;inset:0;width:100%;height:100%;display:block}" +
    ".xm-sl{clip-path:polygon(0 0," + SEAM + ",0 100%)}" +
    ".xm-rd{clip-path:polygon(" + SEAM + ",100% 100%,100% 0);transform-origin:45% 50%;will-change:transform}" +
    ".xm-bub{position:fixed;left:0;top:0;z-index:47;pointer-events:none;background:#fff;border:3px solid #E53935;border-radius:22px;padding:9px 16px 10px;" +
    "box-shadow:0 10px 26px rgba(12,44,66,.28);text-align:center;line-height:1.2;opacity:0;transform:scale(.6);transform-origin:var(--tx,50%) 100%;transition:opacity .35s,transform .45s cubic-bezier(.3,1.6,.5,1);white-space:nowrap}" +
    ".xm-bub.on{opacity:1;transform:scale(1)}" +
    ".xm-bub::after{content:'';position:absolute;bottom:-14px;left:var(--tx,50%);margin-left:-11px;border:11px solid transparent;border-top:14px solid #E53935;border-bottom:0}" +
    ".xm-bub::before{content:'';position:absolute;bottom:-9px;left:var(--tx,50%);margin-left:-8px;border:8px solid transparent;border-top:10px solid #fff;border-bottom:0;z-index:1}" +
    ".xm-bub.dn{transform-origin:var(--tx,50%) 0}" +
    ".xm-bub.dn::after{bottom:auto;top:-14px;border-top:0;border-bottom:14px solid #E53935}" +
    ".xm-bub.dn::before{bottom:auto;top:-9px;border-top:0;border-bottom:10px solid #fff}" +
    ".xm-ho{display:block;font-size:1.5rem;font-weight:800;color:#D32F2F;letter-spacing:.5px}" +
    ".xm-ho span{display:inline-block;opacity:0;transform:translateY(8px) scale(.4)}" +
    ".xm-ho span.p{animation:xmPop .5s cubic-bezier(.3,1.8,.5,1) forwards}" +
    "@keyframes xmPop{to{opacity:1;transform:none}}" +
    ".xm-l2,.xm-l3{display:block;font-weight:800;opacity:0;transform:translateY(4px);transition:opacity .45s,transform .45s}" +
    ".xm-l2{font-size:1.12rem;color:#1B7A3A;margin-top:2px}.xm-l3{font-size:1.02rem;color:#0C2C42}" +
    ".xm-l3 small{display:block;font-size:.84rem;font-weight:700;color:#B4532A;margin-top:1px}" +
    ".xm-bub.s2 .xm-l2,.xm-bub.s3 .xm-l3{opacity:1;transform:none}" +
    ".xm-bal{position:fixed;left:0;top:0;pointer-events:none;z-index:44;will-change:transform}" +
    ".xm-lights{position:absolute;left:0;right:0;bottom:-28px;height:30px;pointer-events:none;overflow:hidden;z-index:1}" +
    ".xm-lights svg{display:block;width:100%;height:30px}" +
    ".xm-b{animation:xmTw 2.4s steps(1) infinite}" +
    "@keyframes xmTw{0%,100%{opacity:1}50%{opacity:.4}}" +
    ".xm-tg,.xm-sd{position:fixed;left:12px;bottom:18px;z-index:61;width:40px;height:40px;border-radius:50%;border:1px solid #CFE3F1;background:rgba(255,255,255,.92);color:#2F7FB5;font-size:20px;line-height:1;cursor:pointer;box-shadow:0 4px 14px rgba(12,44,66,.18);display:flex;align-items:center;justify-content:center;padding:0}" +
    ".xm-sd{bottom:66px;font-size:17px}" +
    ".xm-sd.hint{background:#E53935;border-color:#E53935;animation:xmHint 1s ease-in-out infinite}" +
    "@keyframes xmHint{50%{transform:scale(1.18)}}" +
    ".xm-tg.off{color:#9AA8B4;text-decoration:line-through}" +
    "@media(max-width:899px){.xm-tg{bottom:calc(84px + env(safe-area-inset-bottom,0px));width:36px;height:36px;font-size:18px}" +
    ".xm-sd{bottom:calc(128px + env(safe-area-inset-bottom,0px));width:36px;height:36px;font-size:15px}}" +
    "@media(max-width:699px){.xm-santa{width:min(270px,68vw)}.xm-ho{font-size:1.22rem}.xm-l2{font-size:.98rem}.xm-l3{font-size:.92rem}.xm-bub{padding:7px 12px 8px;border-radius:18px}}" +
    "@media(prefers-reduced-motion:reduce){.xm-b{animation:none}}";
  var st = doc.createElement("style"); st.textContent = css; doc.head.appendChild(st);

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function hdrBottom() {
    var h = doc.querySelector("header"), t = doc.querySelector(".taxibar"), y = h ? h.getBoundingClientRect().bottom : 0;
    if (t) y = Math.max(y, t.getBoundingClientRect().bottom);
    return Math.max(0, y) + (h ? 28 : 0);   // leave room for the hanging lights
  }

  /* ---------- glowing lights under the header ---------- */
  var lights = null;
  function buildLights() {
    var hdr = doc.querySelector("header");
    if (!hdr) return;
    var w = Math.max(320, hdr.clientWidth), gap = small ? 34 : 44, n = Math.ceil(w / gap) + 1;
    var cols = ["#FF3B30", "#FFC400", "#2ECC40", "#2F8CFF", "#FF4FA3"];
    var s = '<svg viewBox="0 0 ' + w + ' 30" preserveAspectRatio="none" aria-hidden="true"><path d="M0 3';
    for (var i = 0; i < n; i++) s += " Q" + (i * gap + gap / 2) + " 13 " + ((i + 1) * gap) + " 3";
    s += '" fill="none" stroke="#2F3B46" stroke-width="1.6" opacity=".7"/>';
    for (var j = 0; j < n; j++) {
      var x = j * gap + gap / 2, c = cols[j % cols.length];
      s += '<g class="xm-b" style="animation-delay:' + (j % 3) * .8 + 's">' +
        '<circle cx="' + x + '" cy="17" r="11" fill="' + c + '" opacity=".28"/>' +
        '<rect x="' + (x - 2.2) + '" y="6.5" width="4.4" height="4" rx="1" fill="#4A5864"/>' +
        '<ellipse cx="' + x + '" cy="17" rx="5.2" ry="7" fill="' + c + '"/>' +
        '<ellipse cx="' + (x - 1.6) + '" cy="14.5" rx="1.5" ry="2.6" fill="#fff" opacity=".8"/></g>';
    }
    lights = doc.createElement("div"); lights.className = "xm-lights"; lights.innerHTML = s + "</svg>";
    hdr.appendChild(lights); placeLights();
  }
  // while the airport-taxi strip is on screen, hang the lights below it so its text stays readable
  var tbar = doc.querySelector(".taxibar");
  function placeLights() {
    if (!lights || !tbar) return;
    var hdr = lights.parentNode, d = Math.max(0, tbar.getBoundingClientRect().bottom - hdr.getBoundingClientRect().bottom);
    lights.style.transform = d ? "translateY(" + d.toFixed(0) + "px)" : "";
  }
  if (tbar) window.addEventListener("scroll", placeLights, { passive: true });

  /* ---------- snow + sparkle canvas ---------- */
  var cv, cx, flakes = [], sparks = [], sprites = [];
  function sprite(kind, r) {
    var c = doc.createElement("canvas"), s = Math.ceil(r * 2 + 6) * DPR; c.width = c.height = s;
    var g = c.getContext("2d"); g.scale(DPR, DPR); var m = r + 3;
    if (kind === 0) {
      var gr = g.createRadialGradient(m, m, 0, m, m, r);
      gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(.6, "rgba(255,255,255,.97)");
      gr.addColorStop(.82, "rgba(176,214,242,.95)"); gr.addColorStop(1, "rgba(120,176,222,0)");
      g.fillStyle = gr; g.beginPath(); g.arc(m, m, r, 0, 6.283); g.fill();
      g.strokeStyle = "rgba(84,146,204,.55)"; g.lineWidth = .9; g.beginPath(); g.arc(m, m, r * .78, 0, 6.283); g.stroke();
    } else {
      for (var pass = 0; pass < 2; pass++) {
        g.strokeStyle = pass ? "rgba(255,255,255,.95)" : "rgba(64,138,204,.95)";
        g.lineWidth = pass ? Math.max(.8, r / 11) : Math.max(1.6, r / 4.2); g.lineCap = "round";
        for (var k = 0; k < 6; k++) {
          var a = k * Math.PI / 3, ex = m + Math.cos(a) * r, ey = m + Math.sin(a) * r;
          g.beginPath(); g.moveTo(m, m); g.lineTo(ex, ey); g.stroke();
          var bx = m + Math.cos(a) * r * .58, by = m + Math.sin(a) * r * .58;
          for (var q = -1; q <= 1; q += 2) {
            var b = a + q * .75; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + Math.cos(b) * r * .34, by + Math.sin(b) * r * .34); g.stroke();
          }
        }
      }
      g.fillStyle = "#fff"; g.beginPath(); g.arc(m, m, Math.max(1.4, r / 6), 0, 6.283); g.fill();
    }
    return c;
  }
  function size() {
    W = window.innerWidth; H = window.innerHeight;
    if (cv) { cv.width = W * DPR; cv.height = H * DPR; cx.setTransform(DPR, 0, 0, DPR, 0, 0); }
  }
  function newFlake(top) {
    var crystal = Math.random() < .38, r = crystal ? rnd(8, 13) : rnd(2.5, 5.5);
    return { x: Math.random() * W, y: top ? -16 : Math.random() * H, r: r, c: crystal, a: rnd(.7, 1),
      vy: .38 + r * .06 + Math.random() * .35, ph: Math.random() * 6.28, sw: .3 + Math.random() * .8,
      rot: Math.random() * 6.28, vr: (Math.random() - .5) * .018, s: crystal ? (r > 10.5 ? 3 : 2) : (r > 4 ? 1 : 0) };
  }

  /* ---------- Santa's voice ---------- */
  var voice = null, unlocked = false, spoke = false;
  function voiceDue() {   // at most once every 75 s, also across pages
    try { return Date.now() - (+sessionStorage.getItem(VKEY) || 0) > 75000; } catch (e) { return true; }
  }
  function playVoice() {
    if (!voice || muted || spoke || !voiceDue()) return;
    try {
      voice.muted = false; voice.currentTime = 0;
      var pr = voice.play();
      var ok = function () { spoke = unlocked = true; if (sd) sd.classList.remove("hint"); try { sessionStorage.setItem(VKEY, String(Date.now())); } catch (e) {} };
      // blocked by the browser (guest hasn't tapped yet): make the speaker button pulse so they can tap it
      spoke = true;   // one tap fires several events: don't restart the voice for each of them
      if (pr && pr.then) pr.then(ok, function () { spoke = false; if (sd) sd.classList.add("hint"); }); else ok();
    } catch (e) {}
  }
  var unlocking = false;
  function onGesture() {
    if (!voice || unlocked || unlocking || muted) return;
    if (spoke && !voice.paused) { unlocked = true; return; }   // the voice is already playing from this tap
    spoke = false;   // a try made before any tap may still be waiting to be refused: try again inside this tap
    if (running && !spoke && voiceDue()) {
      // the guest's first touch: Santa answers straight away (a real, unmuted play inside the tap
      // is what unlocks sound on every browser, iPhone included)
      if (S.st === "wait" && ready) launch();
      if (S.st === "fly" && !S.talked) { S.talked = true; S.talk = performance.now(); S.below = false; bub.classList.add("on"); }
      playVoice(); return;
    }
    unlocking = true;
    try {   // play silently once inside the tap, so later plays are allowed (needed on iPhone/iPad)
      voice.muted = true;
      var pr = voice.play();
      var done = function () { voice.pause(); voice.currentTime = 0; voice.muted = false; unlocked = true; unlocking = false; };
      if (pr && pr.then) pr.then(done, function () { voice.muted = false; unlocking = false; }); else done();
    } catch (e) { unlocking = false; }
  }
  ["mousedown", "pointerup", "touchend", "click", "keydown"].forEach(function (ev) { doc.addEventListener(ev, onGesture, { capture: true, passive: true }); });

  /* ---------- Santa (real sleigh photo, cut out) ---------- */
  var santa = null, rd = null, bub = null, ready = false;
  var S = { st: "wait", next: 0, d: 0, L: 1, lut: [], p: [], dir: 1, x: 0, y: 0, rot: 0, ph: 0, nz: [], talk: 0, talked: false };
  // where Santa's head and the back of the sleigh sit inside the picture (fractions)
  var HEAD = [.14, .36], TAIL = [.05, .9];

  function buildBubble() {
    bub = doc.createElement("div"); bub.className = "xm-bub"; bub.setAttribute("aria-hidden", "true");
    bub.innerHTML = '<b class="xm-ho"><span>Ho</span> <span>ho</span> <span>ho!</span></b>' +
      '<span class="xm-l2">Merry Christmas</span>' +
      '<span class="xm-l3">from MantaAlam! 🎄' + (LOCAL ? "<small>" + LOCAL + "</small>" : "") + "</span>";
    body.appendChild(bub);
  }
  function boxW() { return santa.offsetWidth || (small ? 260 : 380); }
  function boxH() { return boxW() * 526 / 760; }
  function bz(p, t, k) { var u = 1 - t; return u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]; }
  function bzd(p, t, k) { var u = 1 - t; return 3 * u * u * (p[1][k] - p[0][k]) + 6 * u * t * (p[2][k] - p[1][k]) + 3 * t * t * (p[3][k] - p[2][k]); }
  // turn a distance travelled into a curve position, so the sleigh keeps a steady speed
  function tAt(d) {
    var l = S.lut, i = 1;
    while (i < l.length && l[i] < d) i++;
    if (i >= l.length) return 1;
    var a = l[i - 1], b = l[i];
    return (i - 1 + (b > a ? (d - a) / (b - a) : 0)) / (l.length - 1);
  }

  function launch() {
    santa.style.display = "block";
    var w = boxW(), h = boxH(), dir = Math.random() < .5 ? 1 : -1, p0, p1, p2, p3;
    p0 = [rnd(-.1, .35) * W, H + h * .6];
    p3 = Math.random() < .3 ? [rnd(.65, .95) * W, -h * .8] : [W + w * .65, rnd(-.1, .4) * H];
    p1 = [Math.min(p0[0] + rnd(.05, .3) * W, p3[0] - .2 * W), rnd(.45, .8) * H];   // x only moves forward: no turning round
    p2 = [clamp(p0[0] + rnd(.5, .85) * (p3[0] - p0[0]), p1[0] + .08 * W, p3[0] - .05 * W), rnd(.2, .6) * H];
    S.p = [p0, p1, p2, p3];
    if (dir < 0) S.p.forEach(function (q) { q[0] = W - q[0]; });
    S.lut = [0]; var px = S.p[0][0], py = S.p[0][1], L = 0;
    for (var i = 1; i <= 80; i++) { var t = i / 80, x = bz(S.p, t, 0), y = bz(S.p, t, 1); L += Math.hypot(x - px, y - py); S.lut.push(L); px = x; py = y; }
    S.L = L; S.d = 0; S.dir = dir; S.rot = 0; S.ph = 0; S.talk = 0; S.talked = false; spoke = false;
    S.v = (small ? clamp(W * .2, 62, 85) : clamp(W * .085, 80, 130)) / 60;   // px per frame
    S.nz = [rnd(0, 6.28), rnd(0, 6.28), rnd(.0045, .008), rnd(.006, .01)];
    S.st = "fly";
  }
  function land(t) {
    S.st = "wait"; santa.style.display = "none"; hideBubble();
    S.next = t + rnd(12000, 20000);
  }
  function hideBubble() {
    if (!bub) return;
    bub.classList.remove("on", "s2", "s3", "dn");
    [].forEach.call(bub.querySelectorAll(".xm-ho span"), function (s) { s.classList.remove("p"); });
  }
  function offset(fx, fy, w, h) {   // point inside the picture -> screen offset from its centre (follows flip + tilt)
    var ox = (S.dir > 0 ? fx - .5 : .5 - fx) * w, oy = (fy - .5) * h, r = S.rot * Math.PI / 180;
    return [ox * Math.cos(r) - oy * Math.sin(r), ox * Math.sin(r) + oy * Math.cos(r)];
  }
  function placeBubble(w, h) {
    var o = offset(HEAD[0], HEAD[1], w, h), hx = S.x + o[0], hy = S.y + o[1];
    var bw = bub.offsetWidth, bh = bub.offsetHeight, top0 = hdrBottom() + 6;
    var left = clamp(hx - bw * (S.dir > 0 ? .3 : .7), 8, W - bw - 8), top = hy - h * .16 - bh;
    if (top < top0) S.below = true;   // no room above Santa any more: move the bubble under the sleigh (and keep it there)
    if (S.below) top = S.y + h * .52 + 16;
    bub.classList.toggle("dn", !!S.below);
    top = clamp(top, top0, H - bh - 70);
    bub.style.setProperty("--tx", clamp(hx - left, 22, bw - 22).toFixed(0) + "px");
    bub.style.left = left.toFixed(1) + "px"; bub.style.top = top.toFixed(1) + "px";
  }
  function santaStep(t, dt) {
    if (S.st === "wait") { if (ready && t > S.next) launch(); return; }
    var w = boxW(), h = boxH();
    S.d += S.v * dt;
    var tt = tAt(S.d), wob = Math.min(tt, 1 - tt) * 2;
    S.x = bz(S.p, tt, 0) + Math.sin(S.d * S.nz[2] + S.nz[0]) * 10 * wob;
    S.y = bz(S.p, tt, 1) + Math.sin(S.d * S.nz[3] + S.nz[1]) * 12 * wob;
    var vx = bzd(S.p, tt, 0), vy = bzd(S.p, tt, 1);
    var ang = (S.dir > 0 ? Math.atan2(vy, vx) : -Math.atan2(vy, -vx)) * 57.3 * .55;
    S.rot += (clamp(ang, -17, 17) - S.rot) * .04 * dt;
    // reindeer gallop: bounding up and down, pitching around the reins; the sleigh sways behind
    S.ph += .15 * dt;
    var amp = small ? 2.2 : 3.2, g = Math.sin(S.ph);
    rd.style.transform = "translate(" + (Math.cos(S.ph) * amp * .4).toFixed(2) + "px," + (-Math.abs(g) * amp * 1.4 + amp * .7).toFixed(2) + "px) rotate(" + (Math.cos(S.ph) * 1.5).toFixed(2) + "deg)";
    var sway = Math.sin(S.ph * .5 - 1) * amp * .5;
    santa.style.transform = "translate(" + (S.x - w / 2).toFixed(1) + "px," + (S.y - h / 2 + sway).toFixed(1) + "px) rotate(" + S.rot.toFixed(2) + "deg) scale(" + S.dir + ",1)";
    // golden trail from the back of the sleigh
    if (Math.random() < .8 * dt) {
      var o = offset(TAIL[0], TAIL[1], w, h);
      sparks.push({ x: S.x + o[0], y: S.y + o[1] + rnd(-8, 8), l: 1, v: rnd(.1, .7), d: rnd(-.4, .4) });
    }
    // Santa talks once he is well inside the screen
    var o2 = offset(HEAD[0], HEAD[1], w, h), hx = S.x + o2[0], hy = S.y + o2[1], top0 = hdrBottom();
    if (!S.talked && tt > .12 && hx > 40 && hx < W - 40 && hy > top0 + 60 && hy < H - 120) {
      S.talked = true; S.talk = t; S.below = false; bub.classList.add("on"); playVoice();
    }
    if (S.talk) {
      var e = (t - S.talk) / 1000, hos = bub.querySelectorAll(".xm-ho span");
      for (var i = 0; i < 3; i++) if (e > .05 + i * .3 && !hos[i].classList.contains("p")) hos[i].classList.add("p");
      if (e > 1.4) bub.classList.add("s2");
      if (e > 2.9) bub.classList.add("s3");
      if (e > 5.6) { hideBubble(); S.talk = 0; }
      else placeBubble(w, h);
    }
    if (tt >= 1) land(t);
  }

  /* ---------- balloons ---------- */
  var COLS = [["#E53935", "#FF8A80", "#B71C1C"], ["#FFB300", "#FFE082", "#E65100"], ["#2E9D4A", "#A5D6A7", "#1B5E20"], ["#1E9E93", "#9FE3DC", "#0B6B63"], ["#D81B60", "#F8A5C8", "#880E4F"], ["#2F7FE0", "#A8CDF7", "#0D47A1"]];
  var balloons = [], bNext = 0, bId = 0;
  function balloonEl(ci) {
    var c = COLS[ci], d = doc.createElement("div"), w = small ? rnd(42, 54) : rnd(58, 76), id = "xmg" + (++bId);
    d.className = "xm-bal"; d.style.width = w + "px";
    d.innerHTML = '<svg viewBox="0 0 44 92" aria-hidden="true"><defs><radialGradient id="' + id + '" cx="35%" cy="30%" r="75%">' +
      '<stop offset="0" stop-color="' + c[1] + '"/><stop offset=".45" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[2] + '"/></radialGradient></defs>' +
      '<path d="M22 52 q-4 10 2 18 q5 7 -1 16 q-3 4 0 6" fill="none" stroke="#6B7A88" stroke-width="1.2"/>' +
      '<ellipse cx="22" cy="25" rx="19" ry="23" fill="url(#' + id + ')"/><path d="M18.5 47 h7 l-3.5 6 z" fill="' + c[2] + '"/>' +
      '<ellipse cx="14" cy="15" rx="4.2" ry="8" fill="#fff" opacity=".55" transform="rotate(-22 14 15)"/></svg>';
    return { el: d, w: w };
  }

  var raf = 0, last = 0, running = false;
  function frame(t) {
    raf = requestAnimationFrame(frame);
    if (last && t - last < 30) return;   // ~30 fps is plenty for snow and keeps the page (and videos) smooth
    var dt = last ? Math.min((t - last) / 16.67, 4) : 1; last = t;
    cx.clearRect(0, 0, W, H);
    // snow
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.ph += .012 * dt; f.y += f.vy * dt; f.x += Math.sin(f.ph) * f.sw * .5 * dt; f.rot += f.vr * dt;
      if (f.y > H + 16) { flakes[i] = newFlake(true); continue; }
      var sp = sprites[f.s], sz = sp.width / DPR;
      cx.globalAlpha = f.a;
      if (f.c) { cx.save(); cx.translate(f.x, f.y); cx.rotate(f.rot); cx.drawImage(sp, -sz / 2, -sz / 2, sz, sz); cx.restore(); }
      else cx.drawImage(sp, f.x - sz / 2, f.y - sz / 2, sz, sz);
    }
    cx.globalAlpha = 1;
    santaStep(t, dt);
    // gold sparkle trail
    for (var k = sparks.length - 1; k >= 0; k--) {
      var s = sparks[k]; s.l -= .016 * dt; s.y += s.v * dt; s.x += s.d * dt;
      if (s.l <= 0) { sparks.splice(k, 1); continue; }
      cx.globalAlpha = s.l; cx.fillStyle = k % 3 ? "#FFC83D" : "#FFFFFF";
      var r = 1.6 + s.l * 3; cx.beginPath();
      cx.moveTo(s.x, s.y - r * 1.8); cx.lineTo(s.x + r * .45, s.y - r * .45); cx.lineTo(s.x + r * 1.8, s.y); cx.lineTo(s.x + r * .45, s.y + r * .45);
      cx.lineTo(s.x, s.y + r * 1.8); cx.lineTo(s.x - r * .45, s.y + r * .45); cx.lineTo(s.x - r * 1.8, s.y); cx.lineTo(s.x - r * .45, s.y - r * .45); cx.fill();
    }
    cx.globalAlpha = 1;
    // balloons
    if (t > bNext && balloons.length < (small ? 3 : 5)) {
      var b = balloonEl(Math.floor(Math.random() * COLS.length));
      b.x = Math.random() * (W - b.w); b.y = H + 20; b.v = rnd(.5, .9); b.ph = Math.random() * 6.28;
      body.appendChild(b.el); balloons.push(b); bNext = t + rnd(4000, 8500);
    }
    for (var j = balloons.length - 1; j >= 0; j--) {
      var o = balloons[j]; o.y -= o.v * dt; o.ph += .018 * dt;
      if (o.y < -o.w * 2.3) { o.el.remove(); balloons.splice(j, 1); continue; }
      o.el.style.transform = "translate(" + (o.x + Math.sin(o.ph) * 16).toFixed(1) + "px," + o.y.toFixed(1) + "px) rotate(" + (Math.sin(o.ph) * 7).toFixed(1) + "deg)";
    }
  }
  function start() {
    if (running || still) return;
    if (!cv) {
      cv = doc.createElement("canvas"); cv.className = "xm-cv"; cv.setAttribute("aria-hidden", "true"); cx = cv.getContext("2d");
      body.appendChild(cv); size();
      sprites = [sprite(0, 3.4), sprite(0, 5.4), sprite(1, 9), sprite(1, 13)];
      var n = Math.round(Math.min(small ? 28 : 60, W / (small ? 12 : 18)));
      for (var i = 0; i < n; i++) flakes.push(newFlake(false));
      santa = doc.createElement("div"); santa.className = "xm-santa"; santa.setAttribute("aria-hidden", "true");
      var src = "santa-sleigh.webp?v=1";
      santa.innerHTML = '<img class="xm-sl" alt="" width="760" height="526" decoding="async" src="' + src + '">' +
        '<img class="xm-rd" alt="" width="760" height="526" decoding="async" src="' + src + '">';
      rd = santa.querySelector(".xm-rd");
      santa.querySelector(".xm-sl").onload = function () { ready = true; };
      body.appendChild(santa); buildBubble();
      voice = new Audio(); voice.preload = "none"; voice.src = "santa-voice.mp3?v=1";
    }
    cv.style.display = "block"; running = true; last = 0;
    S.st = "wait"; S.next = performance.now() + 3000; bNext = performance.now() + 1200;
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    running = false; cancelAnimationFrame(raf);
    if (cv) cv.style.display = "none";
    if (santa) { santa.style.display = "none"; S.st = "wait"; }
    hideBubble();
    if (voice) try { voice.pause(); } catch (e) {}
    balloons.forEach(function (b) { b.el.remove(); }); balloons = []; sparks = [];
  }

  /* ---------- buttons: effects on/off and Santa's voice on/off ---------- */
  var tg = doc.createElement("button"), sd = doc.createElement("button");
  tg.type = sd.type = "button"; tg.className = "xm-tg"; tg.textContent = "❄"; sd.className = "xm-sd";
  function label() {
    tg.classList.toggle("off", off); tg.setAttribute("aria-label", off ? "Turn Christmas effects on" : "Turn Christmas effects off"); tg.title = tg.getAttribute("aria-label");
    sd.textContent = muted ? "🔇" : "🔊"; sd.setAttribute("aria-label", muted ? "Turn Santa's voice on" : "Mute Santa's voice"); sd.title = sd.getAttribute("aria-label");
    sd.style.display = off || still ? "none" : "";
  }
  tg.onclick = function () {
    off = !off; try { localStorage.setItem(KEY, off ? "1" : "0"); } catch (e) {}
    label();
    if (off) { stop(); if (lights) lights.style.display = "none"; }
    else { if (lights) lights.style.display = ""; else buildLights(); start(); }
  };
  sd.onclick = function () {
    if (sd.classList.contains("hint") && !muted) {   // guest tapped the pulsing speaker: play Santa now
      sd.classList.remove("hint"); spoke = false; try { sessionStorage.removeItem(VKEY); } catch (e) {} playVoice(); return;
    }
    muted = !muted; try { localStorage.setItem(MKEY, muted ? "1" : "0"); } catch (e) {}
    label();
    if (muted) { if (voice) try { voice.pause(); } catch (e) {} }
    else if (bub && bub.classList.contains("on")) { spoke = false; try { sessionStorage.removeItem(VKEY); } catch (e) {} playVoice(); }
  };
  label(); body.appendChild(tg); body.appendChild(sd);

  if (!off) { buildLights(); start(); }
  window.addEventListener("resize", function () { small = window.innerWidth < 700; size(); placeLights(); }, { passive: true });
  doc.addEventListener("visibilitychange", function () { if (doc.hidden) stop(); else if (!off) start(); });
})();
