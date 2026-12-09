/* MantaAlam Christmas magic: snow, Santa's sleigh, balloons and lights.
   Runs only from 1 Dec to 8 Jan (Cairo time). Visitors can switch it off (❄ button).
   Santa rises slowly from the bottom on a random path, stops to greet the guest
   ("Ho ho ho! Merry Christmas!"), then flies away somewhere new.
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

  var KEY = "ma_xmas_off", SKEY = "ma_xmas_snd", off = false, sound = false;
  try { off = localStorage.getItem(KEY) === "1"; sound = localStorage.getItem(SKEY) === "1"; } catch (e) {}
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var doc = document, body = doc.body, W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 2);
  var small = window.innerWidth < 700;
  var lang = (doc.documentElement.lang || "en").slice(0, 2);
  var LOCAL = { de: "Frohe Weihnachten!", it: "Buon Natale!", pl: "Wesołych Świąt!", cs: "Veselé Vánoce!", fr: "Joyeux Noël !", nl: "Vrolijk kerstfeest!" }[lang] || "";

  var css =
    ".xm-cv{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:45}" +
    ".xm-santa{position:fixed;left:0;top:0;width:380px;pointer-events:none;z-index:46;will-change:transform;display:none}" +
    ".xm-santa img{display:block;width:100%;height:auto;filter:drop-shadow(0 0 10px rgba(255,232,170,.5)) drop-shadow(0 10px 14px rgba(12,44,66,.28));transition:filter .8s}" +
    ".xm-santa.greet img{filter:drop-shadow(0 0 22px rgba(255,210,120,.85)) drop-shadow(0 10px 14px rgba(12,44,66,.25))}" +
    ".xm-bub{position:fixed;left:0;top:0;z-index:47;pointer-events:none;background:#fff;border:3px solid #E53935;border-radius:22px;padding:10px 16px 11px;" +
    "box-shadow:0 10px 26px rgba(12,44,66,.28);text-align:center;line-height:1.2;opacity:0;transform:scale(.6);transform-origin:var(--tx,50%) 100%;transition:opacity .35s,transform .45s cubic-bezier(.3,1.6,.5,1);white-space:nowrap}" +
    ".xm-bub.on{opacity:1;transform:scale(1)}" +
    ".xm-bub::after{content:'';position:absolute;bottom:-14px;left:var(--tx,50%);margin-left:-11px;border:11px solid transparent;border-top:14px solid #E53935;border-bottom:0}" +
    ".xm-bub::before{content:'';position:absolute;bottom:-9px;left:var(--tx,50%);margin-left:-8px;border:8px solid transparent;border-top:10px solid #fff;border-bottom:0;z-index:1}" +
    ".xm-ho{display:block;font-size:1.55rem;font-weight:800;color:#D32F2F;letter-spacing:.5px}" +
    ".xm-ho span{display:inline-block;opacity:0;transform:translateY(8px) scale(.4)}" +
    ".xm-ho span.p{animation:xmPop .55s cubic-bezier(.3,1.8,.5,1) forwards}" +
    "@keyframes xmPop{to{opacity:1;transform:none}}" +
    ".xm-mc{display:block;font-size:1.15rem;font-weight:800;color:#1B7A3A;opacity:0;transition:opacity .5s;margin-top:2px}" +
    ".xm-mc small{display:block;font-size:.86rem;font-weight:700;color:#B4532A;margin-top:1px}" +
    ".xm-bub.mc .xm-mc{opacity:1}" +
    ".xm-snd{pointer-events:auto;position:absolute;top:-14px;right:-14px;width:32px;height:32px;border-radius:50%;border:2px solid #E53935;background:#fff;font-size:15px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}" +
    ".xm-bub:not(.on) .xm-snd{pointer-events:none}" +
    ".xm-bal{position:fixed;left:0;top:0;pointer-events:none;z-index:44;will-change:transform;filter:drop-shadow(0 6px 8px rgba(12,44,66,.18))}" +
    ".xm-lights{position:absolute;left:0;right:0;bottom:-28px;height:30px;pointer-events:none;overflow:hidden;z-index:1}" +
    ".xm-lights svg{display:block;width:100%;height:30px}" +
    ".xm-b{animation:xmTw 2.2s ease-in-out infinite}" +
    "@keyframes xmTw{0%,100%{opacity:1}50%{opacity:.4}}" +
    ".xm-tg{position:fixed;left:12px;bottom:18px;z-index:61;width:40px;height:40px;border-radius:50%;border:1px solid #CFE3F1;background:rgba(255,255,255,.92);color:#2F7FB5;font-size:20px;line-height:1;cursor:pointer;box-shadow:0 4px 14px rgba(12,44,66,.18);display:flex;align-items:center;justify-content:center}" +
    ".xm-tg.off{color:#9AA8B4;text-decoration:line-through}" +
    "@media(max-width:899px){.xm-tg{bottom:calc(84px + env(safe-area-inset-bottom,0px));width:36px;height:36px;font-size:18px}}" +
    "@media(max-width:699px){.xm-santa{width:min(260px,66vw)}.xm-ho{font-size:1.25rem}.xm-mc{font-size:1rem}.xm-bub{padding:8px 13px 9px;border-radius:18px}}" +
    "@media(prefers-reduced-motion:reduce){.xm-b{animation:none}}";
  var st = doc.createElement("style"); st.textContent = css; doc.head.appendChild(st);

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(p) { return p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; }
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
      s += '<g class="xm-b" style="animation-delay:' + ((j * 0.41) % 2.2).toFixed(2) + 's">' +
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

  /* ---------- Santa (real sleigh photo, cut out) ---------- */
  var santa = null, simg = null, bub = null, ready = false;
  var S = { st: "wait", next: 0, t: 0, dur: 1, p: [], x: 0, y: 0, f: 1, fx: 1, sc: 1, rot: 0, nz: [] };
  // where Santa's head and the sleigh's back runner sit inside the picture (fractions)
  var HEAD = [.14, .36], TAIL = [.05, .9];

  function speak() {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance("Ho, ho, ho! Merry Christmas!");
      u.lang = "en-GB"; u.pitch = .45; u.rate = .82; u.volume = 1;
      var vs = speechSynthesis.getVoices(), pick = null;
      for (var i = 0; i < vs.length && !pick; i++) if (/^en/i.test(vs[i].lang) && /male|daniel|george|arthur|fred|david|guy|ryan/i.test(vs[i].name) && !/female/i.test(vs[i].name)) pick = vs[i];
      if (pick) u.voice = pick;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  function buildBubble() {
    bub = doc.createElement("div"); bub.className = "xm-bub"; bub.setAttribute("aria-hidden", "true");
    bub.innerHTML = '<b class="xm-ho"><span>Ho</span> <span>ho</span> <span>ho!</span></b>' +
      '<span class="xm-mc">Merry Christmas! 🎄' + (LOCAL ? "<small>" + LOCAL + "</small>" : "") + "</span>" +
      '<button type="button" class="xm-snd" tabindex="-1"></button>';
    var b = bub.querySelector(".xm-snd");
    function lab() { b.textContent = sound ? "🔊" : "🔈"; b.title = sound ? "Santa's voice: on" : "Hear Santa"; }
    lab();
    b.onclick = function (e) {
      e.stopPropagation(); sound = !sound; try { localStorage.setItem(SKEY, sound ? "1" : "0"); } catch (x) {}
      lab(); if (sound) speak(); else if (window.speechSynthesis) speechSynthesis.cancel();
    };
    body.appendChild(bub);
  }
  function boxW() { return santa.offsetWidth || (small ? 250 : 380); }
  function boxH() { return boxW() * 526 / 760; }
  // cubic bezier helpers
  function bz(p, t, k) { var u = 1 - t; return u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]; }
  function bzd(p, t, k) { var u = 1 - t; return 3 * u * u * (p[1][k] - p[0][k]) + 6 * u * t * (p[2][k] - p[1][k]) + 3 * t * t * (p[3][k] - p[2][k]); }
  function newNoise() { S.nz = [rnd(0, 6.28), rnd(0, 6.28), rnd(.006, .011), rnd(.008, .014)]; }

  function santaRise() {
    santa.style.display = "block"; santa.classList.remove("greet");
    var h = boxH(), top = hdrBottom() + h * .5 + 20;
    var x0 = rnd(W * .15, W * .85), tx = small ? rnd(W * .38, W * .62) : rnd(W * .28, W * .72), ty = Math.max(top, rnd(H * .34, H * .52));
    S.p = [[x0, H + h * .7], [x0 + rnd(-.45, .45) * W, H - rnd(.25, .55) * H], [tx + rnd(-.35, .35) * W, ty + rnd(.08, .3) * H], [tx, ty]];
    S.st = "rise"; S.t = 0; S.dur = rnd(430, 560); S.sc = .92; S.rot = 0; newNoise();
    S.fx = tx >= x0 ? 1 : -1; S.f = S.fx;
  }
  function santaExit() {
    var w = boxW(), h = boxH(), side = Math.floor(Math.random() * 3), end;
    if (side === 0) end = [-w * .8, rnd(H * .1, H * .6)];
    else if (side === 1) end = [W + w * .8, rnd(H * .1, H * .6)];
    else end = [rnd(W * .1, W * .9), -h];
    S.p = [[S.x, S.y], [S.x + rnd(-.35, .35) * W, S.y + rnd(-.2, .25) * H], [rnd(W * .15, W * .85), rnd(H * .2, H * .7)], end];
    S.st = "exit"; S.t = 0; S.dur = rnd(480, 620); newNoise();
  }
  function santaHide(t) {
    S.st = "wait"; santa.style.display = "none"; santa.classList.remove("greet");
    S.next = t + rnd(24000, 42000);
  }
  function placeBubble() {
    var w = boxW() * S.sc, h = boxH() * S.sc;
    var hx = S.x + (S.f > 0 ? HEAD[0] - .5 : .5 - HEAD[0]) * w, hy = S.y + (HEAD[1] - .5) * h;
    var bw = bub.offsetWidth, bh = bub.offsetHeight;
    var left = clamp(hx - bw * .35, 8, W - bw - 8), top = Math.max(hdrBottom() + 8, hy - h * .2 - bh);
    bub.style.setProperty("--tx", clamp(hx - left, 22, bw - 22).toFixed(0) + "px");
    bub.style.left = left.toFixed(1) + "px"; bub.style.top = top.toFixed(1) + "px";
  }
  function santaStep(t, dt) {
    if (S.st === "wait") { if (ready && t > S.next) santaRise(); return; }
    S.t += dt;
    var w = boxW(), h = boxH(), shake = 0;
    if (S.st !== "greet") {
      var p = Math.min(S.t / S.dur, 1), e = ease(p);
      var wob = Math.min(p, 1 - p) * 2;   // no wobble at the very start and end
      S.x = bz(S.p, e, 0) + Math.sin(S.t * S.nz[2] * 6.28 + S.nz[0]) * 22 * wob;
      S.y = bz(S.p, e, 1) + Math.sin(S.t * S.nz[3] * 6.28 + S.nz[1]) * 16 * wob;
      var vx = bzd(S.p, e, 0), vy = bzd(S.p, e, 1);
      if (Math.abs(vx) > 40) S.fx = vx > 0 ? 1 : -1;
      var ang = Math.atan2(vy, Math.abs(vx) + 1) * 57.3 * .3;
      S.rot += (clamp(ang, -14, 14) * S.fx - S.rot) * .05 * dt;
      S.sc += ((S.st === "rise" ? .92 + .08 * e : 1 - .15 * e) - S.sc) * .05 * dt;
      if (Math.random() < .8 * dt) {
        var tw = w * S.sc, th = h * S.sc;
        sparks.push({ x: S.x + (S.f > 0 ? TAIL[0] - .5 : .5 - TAIL[0]) * tw, y: S.y + (TAIL[1] - .5) * th + rnd(-8, 8), l: 1, v: rnd(.1, .7), d: rnd(-.4, .4) });
      }
      if (p >= 1) {
        if (S.st === "rise") { S.st = "greet"; S.t = 0; S.gx = S.x; S.gy = S.y; S.fx = S.x < W / 2 ? 1 : -1; santa.classList.add("greet"); }
        else { santaHide(t); return; }
      }
    } else {
      // greet: come closer, turn to the guest, laugh and wish Merry Christmas
      var g = S.t, hos = bub.querySelectorAll(".xm-ho span");
      S.sc += (1.14 - S.sc) * .04 * dt;
      S.rot += (0 - S.rot) * .06 * dt;
      S.x = S.gx + Math.sin(g * .035) * 6; S.y = S.gy + Math.sin(g * .05) * 9;
      if (g > 28 && !bub.classList.contains("on")) { placeBubble(); bub.classList.add("on"); if (sound && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) speak(); }
      for (var i = 0; i < 3; i++) if (g > 36 + i * 20 && !hos[i].classList.contains("p")) hos[i].classList.add("p");
      for (var j = 0; j < 3; j++) { var d = g - (36 + j * 20); if (d > 0 && d < 18) shake = Math.sin(d * 1.1) * 4 * (1 - d / 18); }
      if (g > 100) bub.classList.add("mc");
      if (bub.classList.contains("on")) placeBubble();
      if (Math.random() < .25 * dt) sparks.push({ x: S.x + rnd(-w * .5, w * .5), y: S.y + rnd(-h * .4, h * .4), l: 1, v: rnd(-.3, .3), d: rnd(-.3, .3) });
      if (g > 330) {
        bub.classList.remove("on", "mc"); for (var k = 0; k < 3; k++) hos[k].classList.remove("p");
        santa.classList.remove("greet"); santaExit();
      }
    }
    // smooth turn-around when the direction changes (looks like the sleigh swinging round)
    S.f += (S.fx - S.f) * .045 * dt;
    if (Math.abs(S.f) < .04) S.f = S.fx * .04;
    santa.style.transform = "translate(" + (S.x - w / 2).toFixed(1) + "px," + (S.y - h / 2).toFixed(1) + "px) rotate(" + (S.rot + shake).toFixed(2) + "deg) scale(" + (S.sc * S.f).toFixed(3) + "," + S.sc.toFixed(3) + ")";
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
    var dt = last ? Math.min((t - last) / 16.67, 3) : 1; last = t;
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
      var n = Math.round(Math.min(small ? 42 : 90, W / (small ? 9 : 14)));
      for (var i = 0; i < n; i++) flakes.push(newFlake(false));
      santa = doc.createElement("div"); santa.className = "xm-santa"; santa.setAttribute("aria-hidden", "true");
      simg = new Image(); simg.alt = ""; simg.width = 760; simg.height = 526; simg.decoding = "async";
      simg.onload = function () { ready = true; }; simg.src = "santa-sleigh.webp?v=1";
      santa.appendChild(simg); body.appendChild(santa); buildBubble();
    }
    cv.style.display = "block"; running = true; last = 0;
    S.st = "wait"; S.next = performance.now() + 3000; bNext = performance.now() + 1200;
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    running = false; cancelAnimationFrame(raf);
    if (cv) cv.style.display = "none";
    if (santa) { santa.style.display = "none"; santa.classList.remove("greet"); S.st = "wait"; }
    if (bub) { bub.classList.remove("on", "mc"); [].forEach.call(bub.querySelectorAll(".xm-ho span"), function (s) { s.classList.remove("p"); }); }
    if (window.speechSynthesis) try { speechSynthesis.cancel(); } catch (e) {}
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
  window.addEventListener("resize", function () { small = window.innerWidth < 700; size(); placeLights(); }, { passive: true });
  doc.addEventListener("visibilitychange", function () { if (doc.hidden) stop(); else if (!off) start(); });
})();
