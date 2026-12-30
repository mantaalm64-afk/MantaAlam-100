/* MantaAlam New Year: fireworks, the "Happy New Year from MantaAlam" message, light snow and lights.
   Runs only from 1 Dec to 8 Jan (Cairo time). Visitors can switch it off (button, bottom left).
   The fireworks have sound (made in the browser) and a voice says the greeting (new-year-voice.mp3). Browsers only allow sound after the
   guest has tapped the page once; the speaker button mutes it and the choice is remembered.
   Nothing here blocks clicks; it pauses when the tab is hidden and stays still
   for people who prefer reduced motion. Force it on for testing with ?xmas=1 */
(function () {
  "use strict";
  var force = /[?&]xmas=1\b/.test(location.search);
  var day;
  try { day = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo" }).format(new Date()).slice(5); }
  catch (e) { day = new Date().toISOString().slice(5, 10); }
  var YEAR = new Date().getFullYear() + (day >= "12-01" ? 1 : 0);   // the year being greeted; the voice file says 2027
  var inSeason = day >= "12-01" || day <= "01-08";
  if (!inSeason && !force) return;

  var KEY = "ma_xmas_off", MKEY = "ma_xmas_mute", off = false, muted = false;
  try { off = localStorage.getItem(KEY) === "1"; muted = localStorage.getItem(MKEY) === "1"; } catch (e) {}
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var doc = document, body = doc.body, W = 0, H = 0, DPR = 1;   // snow canvas at 1x: much lighter on phones
  var small = window.innerWidth < 700;
  var lang = (doc.documentElement.lang || "en").slice(0, 2);
  var LOCAL = { de: "Frohes neues Jahr!", it: "Buon anno!", pl: "Szczęśliwego Nowego Roku!", cs: "Šťastný nový rok!", fr: "Bonne année !", nl: "Gelukkig nieuwjaar!", ru: "С Новым годом!", uk: "З Новим роком!", ro: "La mulți ani!" }[lang] || "";

  var css =
    ".xm-cv{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:45}" +
    ".xm-ny{position:fixed;left:50%;top:42%;z-index:47;pointer-events:none;width:max-content;max-width:calc(100vw - 32px);box-sizing:border-box;padding:18px 34px 20px;border-radius:24px;" +
    "background:rgba(8,28,48,.93);border:2px solid #FFC83D;box-shadow:0 16px 44px rgba(8,28,48,.4);text-align:center;color:#fff;line-height:1.2;" +
    "opacity:0;visibility:hidden;transform:translate(-50%,-50%) scale(.6);transition:opacity .45s,transform .6s cubic-bezier(.3,1.6,.5,1),visibility 0s .6s}" +
    ".xm-ny.on{opacity:1;visibility:visible;transform:translate(-50%,-50%) scale(1);transition-delay:0s}" +
    ".xm-ny b{display:block;font-size:2.7rem;font-weight:800;color:#FFD45E;white-space:nowrap}" +
    ".xm-ny i{display:block;font-style:normal;font-size:1.5em;letter-spacing:.06em;line-height:1.1}" +
    ".xm-ny span{display:block;font-size:1.35rem;font-weight:700;margin-top:4px}" +
    ".xm-ny small{display:block;font-size:1.02rem;font-weight:600;color:#BFE0F5;margin-top:7px}" +
    ".xm-lights{position:absolute;left:0;right:0;bottom:-28px;height:30px;pointer-events:none;overflow:hidden;z-index:1}" +
    ".xm-lights svg{display:block;width:100%;height:30px}" +
    ".xm-b{animation:xmTw 2.4s steps(1) infinite}" +
    "@keyframes xmTw{0%,100%{opacity:1}50%{opacity:.4}}" +
    ".xm-tg,.xm-sd{position:fixed;left:12px;bottom:18px;z-index:61;width:40px;height:40px;border-radius:50%;border:1px solid #CFE3F1;background:rgba(255,255,255,.92);color:#2F7FB5;font-size:20px;line-height:1;cursor:pointer;box-shadow:0 4px 14px rgba(12,44,66,.18);display:flex;align-items:center;justify-content:center;padding:0}" +
    ".xm-sd{bottom:66px;font-size:17px}" +
    ".xm-tg.off{opacity:.6;filter:grayscale(1)}" +
    "@media(max-width:899px){.xm-tg{bottom:calc(84px + env(safe-area-inset-bottom,0px));width:36px;height:36px;font-size:18px}.xm-sd{bottom:calc(128px + env(safe-area-inset-bottom,0px));width:36px;height:36px;font-size:15px}}" +
    "@media(max-width:699px){.xm-ny{padding:14px 22px 16px}.xm-ny b{font-size:1.85rem}.xm-ny span{font-size:1.1rem}.xm-ny small{font-size:.92rem}}" +
    "@media(prefers-reduced-motion:reduce){.xm-b{animation:none}}";
  var st = doc.createElement("style"); st.textContent = css; doc.head.appendChild(st);

  function rnd(a, b) { return a + Math.random() * (b - a); }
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

  /* ---------- snow ---------- */
  var cv, cx, flakes = [], sprites = [];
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

  /* ---------- sound: a soft whoosh going up, then a boom and crackle ---------- */
  var ac = null, out = null, noise = null, crack = null, voice = null;
  function audioOn() {   // runs inside the guest's tap, the only moment browsers allow sound to start
    if (muted || off || still || !running) return;
    var A = window.AudioContext || window.webkitAudioContext;
    if (!A) return;
    var first = !ac;
    try {
      if (first) {
        ac = new A(); var sr = ac.sampleRate, i, d;
        out = ac.createGain(); out.gain.value = .55;
        var cp = ac.createDynamicsCompressor(); out.connect(cp); cp.connect(ac.destination);
        fetch("new-year-voice.mp3?v=1").then(function (r) { return r.arrayBuffer(); })
          .then(function (b) { ac.decodeAudioData(b, function (v) { voice = v; if (hideAt) say(); }, function () {}); }).catch(function () {});
        noise = ac.createBuffer(1, sr * 2, sr); d = noise.getChannelData(0);
        for (i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        crack = ac.createBuffer(1, sr * 1.4, sr); d = crack.getChannelData(0);
        for (var n = 0; n < 70; n++) {
          var at = Math.floor(Math.pow(Math.random(), 1.3) * sr * 1.3), len = Math.floor(sr * rnd(.002, .006)), g = rnd(.25, 1) * (1 - at / d.length);
          for (i = 0; i < len && at + i < d.length; i++) d[at + i] += (Math.random() * 2 - 1) * g * (1 - i / len);
        }
      }
      if (ac.state !== "running") ac.resume();
      if (first && !hideAt) { left = Math.max(left, 4); nextRocket = last; due = true; }   // a short show straight away, so the guest hears it
    } catch (e) { ac = null; }
  }
  ["pointerup", "touchend", "click", "keydown"].forEach(function (ev) {
    doc.addEventListener(ev, function () { if (!ac || ac.state !== "running") audioOn(); }, { capture: true, passive: true });
  });
  function canPlay() { return ac && ac.state === "running" && !muted; }
  function play(buf, type, f0, f1, vol, wait, atk, dur, x) {
    var t = ac.currentTime + wait, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), o = g;
    s.buffer = buf; f.type = type; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + atk); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(f); f.connect(g);
    if (ac.createStereoPanner) { o = ac.createStereoPanner(); o.pan.value = (x / W - .5) * 1.2; g.connect(o); }
    o.connect(out); s.start(t, buf === noise ? Math.random() * .5 : 0); s.stop(t + dur + .05);
  }
  function say() {   // the greeting, with the fireworks turned down while the voice speaks
    if (!voice || YEAR !== 2027 || !canPlay()) return;
    var t = ac.currentTime + .35, s = ac.createBufferSource(), g = ac.createGain();
    g.gain.value = .95; s.buffer = voice; s.connect(g); g.connect(ac.destination); s.start(t);
    out.gain.cancelScheduledValues(t); out.gain.setTargetAtTime(.16, t - .1, .1); out.gain.setTargetAtTime(.55, t + voice.duration, .4);
  }
  function whoosh(x) { if (canPlay()) play(noise, "bandpass", 500, 2200, .1, 0, .15, .9, x); }
  function boom(x) {
    if (!canPlay()) return;
    var v = rnd(.7, 1), t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
    play(noise, "lowpass", 1500, 90, .9 * v, 0, .008, 1.3, x);
    play(crack, "highpass", 1800, 2600, .4 * v, .22, .02, 1.3, x);
    o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + .35);
    g.gain.setValueAtTime(.7 * v, t); g.gain.exponentialRampToValueAtTime(.0001, t + .55);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + .6);
  }

  /* ---------- fireworks and the message ---------- */
  var FC = ["#E5252A", "#F2A100", "#1E7BE6", "#12A150", "#E0218A", "#7B3FE4", "#00A3B4"];
  var rockets = [], parts = [], msg = null, left = 0, due = false, nextRocket = 0, nextShow = 0, hideAt = 0;
  function rocket() {
    var y = rnd(.14, .5) * H, vy = -Math.sqrt(2 * .11 * (H - y)), x = rnd(.12, .88) * W;   // just enough speed to stop at y
    whoosh(x);
    rockets.push({ x: x, y: H + 4, vx: rnd(-.6, .6), vy: vy, c: FC[Math.floor(Math.random() * FC.length)] });
  }
  function burst(r) {
    boom(r.x);
    var n = small ? 60 : 96, sp = small ? 5 : 7.6, c2 = FC[Math.floor(Math.random() * FC.length)], ring = Math.random() < .3;
    for (var i = 0; i < n; i++) {
      var a = i / n * 6.283 + rnd(-.05, .05), v = ring ? sp : sp * (.3 + .7 * Math.sqrt(Math.random()));
      parts.push({ x: r.x, y: r.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, k: rnd(.011, .018), c: i % 3 ? r.c : c2 });
    }
    if (msg && due) { due = false; msg.classList.add("on"); hideAt = last + 6000; say(); }
  }
  function fireworks(t, dt) {
    if (t > nextShow) { left = small ? 8 : 11; due = true; nextRocket = t; nextShow = t + 45000; }   // a short show, then a quiet break to read
    if (left > 0 && t > nextRocket) { rocket(); left--; nextRocket = t + rnd(280, 650); }
    if (hideAt && t > hideAt) { msg.classList.remove("on"); hideAt = 0; }
    cx.lineCap = "round";
    for (var i = rockets.length - 1; i >= 0; i--) {
      var r = rockets[i]; r.vy += .11 * dt; r.x += r.vx * dt; r.y += r.vy * dt;
      if (r.vy > -.6) { rockets.splice(i, 1); burst(r); continue; }
      cx.strokeStyle = "#F2A100"; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(r.x, r.y); cx.lineTo(r.x - r.vx * 3, r.y - r.vy * 3); cx.stroke();
    }
    var drag = Math.pow(.965, dt);
    for (var j = parts.length - 1; j >= 0; j--) {
      var p = parts[j]; p.l -= p.k * dt;
      if (p.l <= 0) { parts.splice(j, 1); continue; }
      p.vx *= drag; p.vy = p.vy * drag + .035 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      cx.globalAlpha = Math.min(1, p.l * 1.6); cx.strokeStyle = p.c; cx.lineWidth = 1.6 + p.l * 2.6;
      cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x - p.vx * 3.2, p.y - p.vy * 3.2); cx.stroke();
    }
    cx.globalAlpha = 1;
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
    fireworks(t, dt);
  }
  function start() {
    if (running || still) return;
    if (!cv) {
      cv = doc.createElement("canvas"); cv.className = "xm-cv"; cv.setAttribute("aria-hidden", "true"); cx = cv.getContext("2d");
      body.appendChild(cv); size();
      sprites = [sprite(0, 3.4), sprite(0, 5.4), sprite(1, 9), sprite(1, 13)];
      var n = Math.round(Math.min(small ? 28 : 60, W / (small ? 12 : 18)));
      for (var i = 0; i < n; i++) flakes.push(newFlake(false));
      msg = doc.createElement("div"); msg.className = "xm-ny"; msg.setAttribute("aria-hidden", "true");
      msg.innerHTML = "<b>Happy New Year<i>" + YEAR + "</i></b><span>from MantaAlam</span>" + (LOCAL ? "<small>" + LOCAL + "</small>" : "");
      body.appendChild(msg);
    }
    if (ac && !muted) ac.resume();
    cv.style.display = "block"; running = true; last = 0;
    left = 0; hideAt = 0; nextShow = performance.now() + 1200;
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    running = false; cancelAnimationFrame(raf);
    if (cv) cv.style.display = "none";
    if (msg) msg.classList.remove("on");
    rockets = []; parts = [];
    if (ac && ac.state === "running") ac.suspend();
  }

  /* ---------- buttons: effects on/off and sound on/off ---------- */
  var tg = doc.createElement("button"), sd = doc.createElement("button");
  tg.type = sd.type = "button"; tg.className = "xm-tg"; tg.textContent = "🎆"; sd.className = "xm-sd";
  function label() {
    tg.classList.toggle("off", off); tg.setAttribute("aria-label", off ? "Turn New Year effects on" : "Turn New Year effects off"); tg.title = tg.getAttribute("aria-label");
    sd.textContent = muted ? "🔇" : "🔊"; sd.setAttribute("aria-label", muted ? "Turn fireworks sound on" : "Mute fireworks sound"); sd.title = sd.getAttribute("aria-label");
    sd.style.display = off || still ? "none" : "";
  }
  sd.onclick = function () {
    muted = !muted; try { localStorage.setItem(MKEY, muted ? "1" : "0"); } catch (e) {}
    label();
    if (muted) { if (ac) ac.suspend(); } else audioOn();
  };
  tg.onclick = function () {
    off = !off; try { localStorage.setItem(KEY, off ? "1" : "0"); } catch (e) {}
    label();
    if (off) { stop(); if (lights) lights.style.display = "none"; }
    else { if (lights) lights.style.display = ""; else buildLights(); start(); }
  };
  label(); body.appendChild(tg); body.appendChild(sd);

  if (!off) { buildLights(); start(); }
  window.addEventListener("resize", function () { small = window.innerWidth < 700; size(); placeLights(); }, { passive: true });
  doc.addEventListener("visibilitychange", function () { if (doc.hidden) stop(); else if (!off) start(); });
})();
