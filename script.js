/* Isabella D'Aniello portfolio: dogs, tool sidebar and DJ booth.
   Plain JavaScript, no libraries. Edit the colors and timings at the top of each section. */
(function () {
  'use strict';

  var ACC = '#ff3d9a';
  var ACC2 = '#ff6bb5';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------ */
  /* TOOLS: cursor, hand, bone                                           */
  /* ------------------------------------------------------------------ */
  var ICONS = {
    cursor: { vb: '0 0 11 11', w: 11, h: 11, d: 'M1 0h1v1h-1z M1 1h2v1h-2z M1 2h3v1h-3z M1 3h4v1h-4z M1 4h5v1h-5z M1 5h6v1h-6z M1 6h7v1h-7z M1 7h3v1h-3z M5 7h2v1h-2z M5 8h2v1h-2z M6 9h2v1h-2z', hot: [1, 1] },
    hand: { vb: '0 0 11 11', w: 11, h: 11, d: 'M2 0h1v5h-1z M4 0h1v5h-1z M6 0h1v5h-1z M8 1h1v4h-1z M1 5h9v4h-9z M0 6h1v2h-1z M3 9h5v2h-5z', hot: [5, 1] },
    bone: { vb: '0 0 15 6', w: 15, h: 6, d: 'M0 0h3v2h-3z M0 4h3v2h-3z M2 2h11v2h-11z M12 0h3v2h-3z M12 4h3v2h-3z', hot: [7, 3] }
  };

  function cursorURL(icon, fill, outline) {
    var s = 3, svg, hx = icon.hot[0] * s, hy = icon.hot[1] * s;
    if (outline) {
      /* light theme: a 1px dark outline so white cursors stay visible */
      var o = '', offs = [[.34, 0], [-.34, 0], [0, .34], [0, -.34]];
      for (var q = 0; q < offs.length; q++) o += '<path transform="translate(' + offs[q][0] + ' ' + offs[q][1] + ')" d="' + icon.d + '"/>';
      svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 ' + (icon.w + 2) + ' ' + (icon.h + 2) + '" width="' + (icon.w + 2) * s + '" height="' + (icon.h + 2) * s + '" shape-rendering="crispEdges"><g fill="' + outline + '">' + o + '</g><path fill="' + fill + '" d="' + icon.d + '"/></svg>';
      hx += s; hy += s;
    } else {
      svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + icon.vb + '" width="' + icon.w * s + '" height="' + icon.h * s + '" shape-rendering="crispEdges"><path fill="' + fill + '" d="' + icon.d + '"/></svg>';
    }
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '") ' + hx + ' ' + hy + ', auto';
  }

  var herobody = document.getElementById('herobody');
  /* ---- light / dark theme switch (choice saved in localStorage) ---- */
  var themeBtn = document.getElementById('theme');
  /* light switch art, 26 x 24 pixels at 2px each. Colors come from the #theme rules in index.html.
     The lever is up in the light theme, down in the dark theme. */
  function px(v, d) { return '<path style="fill:var(--' + v + ')" d="' + d + '"/>'; }
  var PLATE =
    px('o', 'M1 0h24v24h-24z M0 1h26v22h-26z') +
    px('plate', 'M1 1h24v22h-24z') +
    px('edge', 'M1 1h2v22h-2z M9 7h1v11h-1z') +
    px('lite', 'M3 1h1v22h-1z M4 22h20v1h-20z M24 2h1v20h-1z') +
    px('o', 'M5 3h1v1h-1z M21 3h1v1h-1z M5 20h1v1h-1z M21 20h1v1h-1z M10 6h7v12h-7z');
  var LEVER_DOWN =
    px('slot', 'M11 7h5v4h-5z') +
    px('o', 'M16 12h2v5h-2z M18 13h1v3h-1z') +
    px('face', 'M11 12h5v1h-5z M11 13h6v1h-6z M11 14h7v1h-7z') +
    px('edge', 'M11 12h1v3h-1z') +
    px('tip', 'M12 14h6v1h-6z') +
    px('under', 'M11 15h7v1h-7z M11 16h6v1h-6z');
  var LEVER_UP =
    px('slot', 'M11 13h5v4h-5z') +
    px('o', 'M16 7h2v5h-2z M18 8h1v3h-1z') +
    px('face', 'M11 7h6v1h-6z M11 8h7v2h-7z M11 10h6v1h-6z M11 11h5v1h-5z') +
    px('edge', 'M11 8h1v4h-1z') +
    px('tip', 'M11 7h6v1h-6z M12 8h6v1h-6z');
  function isLight() { return document.documentElement.getAttribute('data-theme') === 'light'; }
  function applyCursors() {
    var o = isLight() ? '#2a1245' : null;
    herobody.style.setProperty('--cur-hand', cursorURL(ICONS.hand, '#ffd0e8', o));
    herobody.style.setProperty('--cur-bone', cursorURL(ICONS.bone, '#ffffff', o));
  }
  function paintThemeBtn() {
    themeBtn.innerHTML = '<svg aria-hidden="true" viewBox="0 0 26 24" width="52" height="48" shape-rendering="crispEdges">' + PLATE + (isLight() ? LEVER_UP : LEVER_DOWN) + '</svg>';
    themeBtn.setAttribute('aria-checked', isLight() ? 'true' : 'false');
  }
  themeBtn.addEventListener('click', function () {
    var t = isLight() ? 'dark' : 'light';
    if (t === 'light') document.documentElement.setAttribute('data-theme', 'light');
    else document.documentElement.removeAttribute('data-theme');
    try { localStorage.setItem('theme', t); } catch (e) {}
    applyCursors();
    paintThemeBtn();
  });
  applyCursors();
  paintThemeBtn();

  var tool = 'cursor';
  var toolBtns = document.querySelectorAll('.toolbtn');

  function setTool(t) {
    tool = t;
    herobody.className = 'tool-' + t;
    for (var i = 0; i < toolBtns.length; i++) {
      toolBtns[i].setAttribute('aria-pressed', toolBtns[i].getAttribute('data-tool') === t ? 'true' : 'false');
    }
    for (var j = 0; j < dogs.length; j++) updateAria(dogs[j]);
  }
  for (var tb = 0; tb < toolBtns.length; tb++) {
    toolBtns[tb].addEventListener('click', function (e) {
      setTool(e.currentTarget.getAttribute('data-tool'));
    });
  }

  /* ------------------------------------------------------------------ */
  /* DOGS                                                                */
  /* ------------------------------------------------------------------ */
  var zone = document.getElementById('dogzone');
  var heroBtns = document.getElementById('herobtns');

  /* ------------------------------------------------------------------ */
  /* DOGHOUSE: click to send every dog to sleep, click again to wake them */
  /* ------------------------------------------------------------------ */
  var WAKE_STAGGER = 1200; /* ms between each dog waking up */
  var ZZZ_DELAY = 1500;   /* ms after everyone is inside before the zzZ starts */
  var toolsEl = document.getElementById('tools');
  var sleepMode = false;
  var zzzAt = 0;
  var doorPx = 0, doorInPx = 0, zoneW = 1;
  var ENTER_SHIFT = 6; /* px: dogs walking IN vanish this far left of the doorway middle (exit is unchanged) */ /* x of the door's right edge, zone width (px) */
  var HOUSE_ART =
    '<svg aria-hidden="true" viewBox="0 0 24 17" width="96" height="68" shape-rendering="crispEdges" style="display:block">' +
    '<path fill="#ff3fa4" d="M6 2h10v1h-10z M5 3h1v1h-1z M4 4h1v1h-1z M3 5h1v1h-1z M2 6h1v1h-1z M1 7h1v1h-1z"/>' +
    '<path fill="#c42a72" d="M5 4h9v1h-9z M4 5h9v1h-9z M3 6h9v1h-9z M2 7h9v1h-9z"/>' +
    '<path fill="#ff7bbd" d="M6 3h9v1h-9z"/>' +
    '<path fill="#ffe0f2" d="M16 2h2v1h-2z M15 3h4v1h-4z M14 4h2v1h-2z M18 4h2v1h-2z M13 5h2v1h-2z M19 5h2v1h-2z M12 6h2v1h-2z M20 6h2v1h-2z M11 7h2v1h-2z M21 7h2v1h-2z M1 8h11v1h-11z M22 8h2v1h-2z M10 9h14v1h-14z"/>' +
    '<path fill="#8a5bb8" d="M16 4h2v1h-2z M15 5h4v1h-4z M14 6h6v1h-6z M13 7h8v1h-8z M12 8h10v1h-10z M13 10h1v1h-1z M20 10h1v1h-1z"/>' +
    '<path fill="#5b3585" d="M11 10h2v1h-2z M21 10h2v1h-2z M11 11h2v1h-2z M21 11h2v1h-2z M11 12h2v1h-2z M21 12h2v1h-2z M11 13h2v1h-2z M21 13h2v1h-2z M11 14h2v1h-2z M21 14h2v1h-2z M11 15h2v1h-2z M21 15h2v1h-2z M11 16h2v1h-2z M21 16h2v1h-2z"/>' +
    '<path fill="#6a3a96" d="M3 9h7v1h-7z M3 11h7v1h-7z M3 13h7v1h-7z M3 15h7v1h-7z"/>' +
    '<path fill="#4a2670" d="M2 9h1v1h-1z M2 10h9v1h-9z M2 11h1v1h-1z M10 11h1v1h-1z M2 12h9v1h-9z M2 13h1v1h-1z M10 13h1v1h-1z M2 14h9v1h-9z M2 15h1v1h-1z M10 15h1v1h-1z M2 16h9v1h-9z"/>' +
    '<path fill="#12041a" d="M14 11h6v1h-6z M14 12h6v1h-6z M14 13h6v1h-6z M14 14h6v1h-6z M14 15h6v1h-6z M14 16h6v1h-6z"/>' +
    '<path fill="#ff3fa4" d="M14 10h6v1h-6z M13 11h1v1h-1z M20 11h1v1h-1z M13 12h1v1h-1z M20 12h1v1h-1z M13 13h1v1h-1z M20 13h1v1h-1z M13 14h1v1h-1z M20 14h1v1h-1z M13 15h1v1h-1z M20 15h1v1h-1z M13 16h1v1h-1z M20 16h1v1h-1z"/>' +
    '</svg>';
  var Z_ART = '<svg aria-hidden="true" viewBox="0 0 5 5" shape-rendering="crispEdges"><path d="M0 0h5v1h-5z M3 1h1v1h-1z M2 2h1v1h-1z M1 3h1v1h-1z M0 4h5v1h-5z"/></svg>';
  var house = document.createElement('button');
  house.type = 'button';
  house.id = 'house';
  house.innerHTML = HOUSE_ART + '<span class="zzz" aria-hidden="true">' + Z_ART + Z_ART + Z_ART + '</span>';
  zone.appendChild(house);

  function updateHouse() {
    house.setAttribute('aria-pressed', sleepMode ? 'true' : 'false');
    house.setAttribute('aria-label', sleepMode ? 'Doghouse. Press to wake the dogs.' : 'Doghouse. Press to send the dogs to sleep.');
  }
  function isFloating(d) { return d.n >= 3 || d.f > 0; }
  house.addEventListener('click', function () {
    /* nobody is on the ground to hear it: ignore the click while ALL dogs are floating */
    if (!sleepMode && dogs.every(isFloating)) return;
    sleepMode = !sleepMode;
    var now = Date.now();
    zzzAt = 0;
    if (sleepMode) {
      /* every free dog turns toward the house right now */
      var m = measure();
      for (var i = 0; i < dogs.length; i++) {
        var d = dogs[i];
        if (d.state === 'walk' && d.n < 3 && d.f === 0) { d.state = 'home'; d.dir = m.doorIn > d.x ? 1 : -1; }
      }
    } else {
      house.classList.remove('sleeping'); /* zzZ stops right away */
      var k = 0;
      for (var j = 0; j < dogs.length; j++) {
        var e = dogs[j];
        if (e.state === 'asleep') { e.wakeAt = now + k * WAKE_STAGGER; k++; }
        else if (e.state === 'home' || e.state === 'enter') { e.state = 'walk'; e.op = 1; }
      }
    }
    updateHouse();
  });
  updateHouse();

  var mobileMQ = window.matchMedia ? window.matchMedia('(max-width:719px)') : null;
  function wakeAllNow() {
    sleepMode = false; zzzAt = 0;
    house.classList.remove('sleeping');
    for (var w = 0; w < dogs.length; w++) {
      var s = dogs[w].state;
      if (s === 'asleep' || s === 'home' || s === 'enter') { dogs[w].state = 'walk'; dogs[w].op = 1; }
    }
    updateHouse();
  }

  var PAL = [
    { body: '#2a2a2a', ear: '#6e6e6e', band: '#ffffff', eye: '#ffffff', nose: '#bdbdbd' },
    { body: '#ffffff', ear: '#9a9a9a', band: '#2a2a2a', eye: '#12041a', nose: '#12041a' },
    { body: '#9a9a9a', ear: '#4a4a4a', band: '#ffffff', eye: '#12041a', nose: '#12041a' },
    { body: '#4a4a4a', ear: '#2a2a2a', band: '#ffffff', eye: '#ffffff', nose: '#bdbdbd' },
    { body: '#d8d8d8', ear: '#7a7a7a', band: '#2a2a2a', eye: '#12041a', nose: '#12041a' },
    { body: '#1c1c1c', ear: '#ffffff', band: '#ffffff', eye: '#ffffff', nose: '#bdbdbd' }
  ];
  var BALLOON_COLORS = [ACC, ACC2, '#ffd23d', '#00d4c8', '#c13bff', '#ff8a3d', '#5cff7a', '#4d8bff'];
  var OFFS = [0, -20, 20];
  var TICK = 130;
  var SIT_MS = 2400;
  var EAT_MS = 2200;
  var BURP_MS = 1800;
  var BURP_CHANCE = 0.6; /* chance a dog burps after finishing a bone (0 to 1) */

  /* Each dog says one of these after eating, sometimes */
  var BURPS = [
    { t: '*burp*', w: 60 },
    { t: '*BURP*', w: 20 },
    { t: '*buurp*', w: 20 },
  ];
  function pickBurp() {
    var total = 0, i;
    for (i = 0; i < BURPS.length; i++) total += BURPS[i].w;
    var r = Math.random() * total;
    for (i = 0; i < BURPS.length; i++) {
      r -= BURPS[i].w;
      if (r < 0) return BURPS[i].t;
    }
    return BURPS[0].t;
  }

  var LEGS_A = 'M4 5h1v2h-1z M6 5h1v1h-1z M12 5h1v1h-1z M14 5h1v2h-1z';
  var LEGS_B = 'M4 5h1v1h-1z M6 5h1v2h-1z M12 5h1v2h-1z M14 5h1v1h-1z';
  var LEGS_AIR = 'M4 5h1v1h-1z M6 5h1v1h-1z M12 5h1v1h-1z M14 5h1v1h-1z';
  var TAIL = 'M1 1h1v1h-1z M2 1h1v2h-1z M0 0h1v1h-1z';

  function spriteInner(d) {
        var air = d.n >= 3 || d.f > 0;
    var body, ear, band, eye, nose;
    if (d.state === 'sit' && !air) {
      body = 'M2 4h6v3h-6z M8 3h5v3h-5z M12 2h3v4h-3z M13 0h4v3h-4z M17 1h2v2h-2z M12 6h1v2h-1z M14 6h1v2h-1z M6 7h3v1h-3z' + (d.fr ? ' M0 5h2v1h-2z' : ' M0 6h2v1h-2z');
      ear = 'M13 0h2v3h-2z';
      band = 'M9 3h1v3h-1z';
      eye = 'M16 1h1v1h-1z';
      nose = 'M18 1h1v1h-1z';
    } else if (d.state === 'eat' && !air) {
      body = 'M3 2h12v3h-12z ' + TAIL + ' ' + LEGS_A + (d.fr ? ' M14 2h4v4h-4z M18 4h2v2h-2z' : ' M14 3h4v4h-4z M18 5h2v2h-2z');
      ear = d.fr ? 'M14 2h2v3h-2z' : 'M14 3h2v3h-2z';
      band = 'M9 2h1v3h-1z';
      eye = d.fr ? 'M17 3h1v1h-1z' : 'M17 4h1v1h-1z';
      nose = d.fr ? 'M19 4h1v1h-1z' : 'M19 5h1v1h-1z';
    } else {
      var legs = air ? LEGS_AIR : (d.fr ? LEGS_B : LEGS_A);
      body = 'M3 2h12v3h-12z M15 1h4v4h-4z M19 3h2v2h-2z ' + TAIL + ' ' + legs;
      ear = 'M15 2h2v3h-2z M15 1h2v1h-2z';
      band = 'M9 2h1v3h-1z';
      eye = 'M18 2h1v1h-1z';
      nose = 'M20 3h1v1h-1z';
    }
    return { body: body, ear: ear, band: band, eye: eye, nose: nose };
    /*unused*/ return '<path fill="' + p.body + '" d="' + body + '"/>' +
      '<path fill="' + p.ear + '" d="' + ear + '"/>' +
      (d.n > 0 ? '<path fill="' + p.band + '" d="' + band + '"/>' : '') +
      '<path fill="' + p.eye + '" d="' + eye + '"/>' +
      '<path fill="' + p.nose + '" d="' + nose + '"/>';
  }

  var BONE_STAGES = [
    'M0 0h3v2h-3z M0 4h3v2h-3z M2 2h11v2h-11z M12 0h3v2h-3z M12 4h3v2h-3z',
    'M0 0h3v2h-3z M0 4h3v2h-3z M2 2h7v2h-7z',
    'M2 3h3v2h-3z M6 4h2v1h-2z'
  ];

  var HEART = 'M1 0h3v1h-3z M5 0h3v1h-3z M0 1h9v3h-9z M1 4h7v1h-7z M2 5h5v1h-5z M3 6h3v1h-3z M4 7h1v1h-1z';
  var STAR = 'M3 0h1v2h-1z M0 2h7v1h-7z M1 3h5v1h-5z M2 4h3v1h-3z M1 5h2v1h-2z M4 5h2v1h-2z M0 6h2v1h-2z M5 6h2v1h-2z';

  var dogs = [];
  var starts = [{ x: 6, dir: 1 }, { x: 22, dir: -1 }, { x: 40, dir: 1 }, { x: 58, dir: -1 }, { x: 74, dir: 1 }, { x: 88, dir: -1 }];

  function makeDog(i, s) {
    var d = {
      id: i, x: s.x, dir: s.dir, n: 0, f: 0, fr: 0, op: 1, puff: 0, mode: null,
      cols: [], state: 'walk', t: 0, boneStage: 0, key: '', bonesShown: false, bubbleShown: false
    };
    var el = document.createElement('div');
    el.className = i % 2 ? 'dog dog-extra' : 'dog'; /* every other dog is hidden on phones */
    el.style.cssText = 'position:absolute;width:63px;height:24px;';
    el.innerHTML =
      '<div class="balloons"></div>' +
      '<svg class="puff" aria-hidden="true" viewBox="-1 -1 9 9" width="36" height="36" shape-rendering="crispEdges" fill="#ffffff" style="position:absolute;bottom:66px;display:none"><path d="' + STAR + '"/></svg>' +
      '<div class="fx" aria-hidden="true" style="position:absolute;left:0;bottom:0;width:63px;height:24px;pointer-events:none"></div>' +
      '<svg class="bone" aria-hidden="true" viewBox="0 0 15 6" width="30" height="12" shape-rendering="crispEdges" fill="#fff4fb" style="position:absolute;bottom:0;display:none"><path d="' + BONE_STAGES[0] + '"/></svg>' +
      '<div class="bubble" role="status" style="display:none"></div>' +
      '<button type="button" class="dogbtn" style="position:absolute;left:0;bottom:0;width:63px;height:24px;padding:0;background:none;border:0;line-height:0">' +
      '<svg aria-hidden="true" viewBox="0 0 21 8" width="63" height="24" shape-rendering="crispEdges" style="display:block"></svg>' +
      '</button>';
    d.el = el;
    d.balloonsEl = el.querySelector('.balloons');
    d.puffEl = el.querySelector('.puff');
    d.fxEl = el.querySelector('.fx');
    d.boneEl = el.querySelector('.bone');
    d.bubbleEl = el.querySelector('.bubble');
    d.btn = el.querySelector('.dogbtn');
    d.svg = d.btn.querySelector('svg');
    var pp = PAL[i % PAL.length], NS = 'http://www.w3.org/2000/svg';
    function mk(fill) { var e = document.createElementNS(NS, 'path'); e.setAttribute('fill', fill); d.svg.appendChild(e); return e; }
    d.pBody = mk(pp.body); d.pEar = mk(pp.ear); d.pBand = mk(pp.band); d.pEye = mk(pp.eye); d.pNose = mk(pp.nose);
    d.btn.addEventListener('mouseenter', function () { d.hover = true; });
    d.btn.addEventListener('mouseleave', function () { d.hover = false; });
    d.btn.addEventListener('click', function () { onDogClick(d); });
    zone.appendChild(el);
    return d;
  }

  function updateAria(d) {
    var label;
    if (tool === 'hand') label = 'Pet dog ' + (d.id + 1);
    else if (tool === 'bone') label = 'Feed dog ' + (d.id + 1);
    else label = 'Tie a balloon to dog ' + (d.id + 1) + '. It has ' + d.n + (d.n === 1 ? ' balloon.' : ' balloons.');
    d.btn.setAttribute('aria-label', label);
  }

  function hideBubble(d) {
    d.bubbleEl.style.display = 'none';
    d.bubbleShown = false;
  }
  function hideBone(d) {
    d.boneEl.style.display = 'none';
  }

  function spawnHeart(d, n) {
    for (var k = 0; k < n; k++) {
      (function () {
        var h = document.createElement('div');
        h.className = 'heart';
        var c = Math.random() < 0.5 ? ACC : ACC2;
        var left = 26 + Math.round(Math.random() * 30) - 15;
        h.style.cssText = 'position:absolute;left:' + left + 'px;bottom:26px;line-height:0';
        h.innerHTML = '<svg aria-hidden="true" viewBox="0 0 9 8" width="18" height="16" shape-rendering="crispEdges" fill="' + c + '"><path d="' + HEART + '"/></svg>';
        d.fxEl.appendChild(h);
        setTimeout(function () { if (h.parentNode) h.parentNode.removeChild(h); }, 1300);
      })();
    }
  }

  function tie(d) {
    if (d.cols.length >= 3) return;
    var free = [];
    for (var c = 0; c < BALLOON_COLORS.length; c++) if (d.cols.indexOf(c) < 0) free.push(c);
    d.cols.push(free[Math.floor(Math.random() * free.length)]);
    d.n = d.cols.length;
    if (d.n >= 3 && d.state !== 'walk') {
      d.state = 'walk';
      hideBubble(d);
      hideBone(d);
    }
    updateAria(d);
    render(d);
  }

  function pop(d, j) {
    if (tool !== 'cursor') return;
    d.cols.splice(j, 1);
    d.n = d.cols.length;
    d.puff = 3;
    updateAria(d);
    render(d);
  }

  function onDogClick(d) {
    var floating = d.n >= 3 || d.f > 0;
    if (tool !== 'cursor' && (d.state === 'home' || d.state === 'enter' || d.state === 'exit' || d.state === 'asleep')) return;
    if (tool === 'cursor') {
      tie(d);
    } else if (tool === 'hand') {
      if (floating) return;
      hideBubble(d);
      hideBone(d);
      d.state = 'sit';
      d.t = SIT_MS;
      spawnHeart(d, 2);
      render(d);
    } else if (tool === 'bone') {
      if (floating) return;
      if (d.state === 'eat' || d.state === 'burp') return;
      hideBubble(d);
      d.state = 'eat';
      d.t = EAT_MS;
      d.boneStage = 0;
      render(d);
    }
  }

  function syncBalloons(d) {
    var cx = d.dir > 0 ? 28 : 35;
    var list = d.balloonsEl.children;
    while (list.length > d.cols.length) d.balloonsEl.removeChild(list[list.length - 1]);
    while (list.length < d.cols.length) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'bal';
      b.style.cssText = 'position:absolute;bottom:21px;width:44px;height:60px;padding:0 8px;box-sizing:border-box;background:none;border:0;line-height:0';
      b.innerHTML = '<svg aria-hidden="true" viewBox="0 0 7 14" width="28" height="56" shape-rendering="crispEdges"><path class="bc" d="M2 0h3v1h-3z M1 1h5v1h-5z M0 2h7v3h-7z M1 5h5v1h-5z M2 6h3v1h-3z M3 7h1v1h-1z"/><path fill="#ffffff" d="M1 2h1v1h-1z"/><path fill="#c9a8e0" d="M3 8h1v6h-1z"/></svg>';
      b.addEventListener('click', function (e) {
        var idx = Array.prototype.indexOf.call(d.balloonsEl.children, e.currentTarget);
        pop(d, idx);
      });
      d.balloonsEl.appendChild(b);
    }
    for (var j = 0; j < list.length; j++) {
      list[j].style.left = (cx + OFFS[j] - 22) + 'px';
      list[j].setAttribute('aria-label', 'Pop a balloon on dog ' + (d.id + 1));
      list[j].querySelector('.bc').setAttribute('fill', BALLOON_COLORS[d.cols[j]]);
    }
    d.puffEl.style.left = (cx - 18) + 'px';
    d.puffEl.style.display = d.puff > 0 ? 'block' : 'none';
  }

  function render(d) {
    var bottom = 'calc(6px + (100% - 94px) * ' + d.f.toFixed(4) + ')';
    d.el.style.left = d.x.toFixed(2) + '%';
    d.el.style.bottom = bottom;
    d.svg.style.transform = d.dir > 0 ? 'none' : 'scaleX(-1)';
    var key = [d.state, d.fr, d.n > 0 ? 1 : 0, d.n >= 3 || d.f > 0 ? 1 : 0].join('|');
    if (key !== d.key) {
      d.key = key;
    }
    var sp = spriteInner(d);
    d.pBody.setAttribute('d', sp.body);
    d.pEar.setAttribute('d', sp.ear);
    d.pBand.setAttribute('d', sp.band);
    d.pBand.style.display = d.n > 0 ? '' : 'none';
    d.pEye.setAttribute('d', sp.eye);
    d.pNose.setAttribute('d', sp.nose);
    d.fxEl.style.transform = 'none';
    d.el.style.zIndex = 3;
    d.el.style.opacity = d.op < 1 ? d.op.toFixed(2) : '';
    if (d.state === 'enter' || d.state === 'exit') {
      var dp = d.state === 'enter' ? doorInPx : doorPx;
      var cut = Math.max(0, Math.min(64, dp - d.x / 100 * zoneW));
      d.el.style.clipPath = 'inset(0 0 0 ' + cut.toFixed(1) + 'px)';
    } else if (d.el.style.clipPath) d.el.style.clipPath = '';
    d.el.style.visibility = d.state === 'asleep' ? 'hidden' : '';
    syncBalloons(d);

    /* bone and bubble sit in front of the dog's face */
    if (d.state === 'eat') {
      d.boneEl.style.display = 'block';
      d.boneEl.style.left = (d.dir > 0 ? 44 : -11) + 'px';
      d.boneEl.firstChild.setAttribute('d', BONE_STAGES[Math.min(2, d.boneStage)]);
    } else {
      hideBone(d);
    }
    if (d.state === 'burp') {
      d.bubbleEl.style.display = 'block';
      d.bubbleEl.style.left = (d.dir > 0 ? 22 : -14) + 'px';
      d.bubbleEl.className = 'bubble ' + (d.dir > 0 ? 'tailL' : 'tailR');
    }
  }

  function startBurp(d) {
    d.state = 'burp';
    d.t = BURP_MS;
    d.bubbleEl.textContent = pickBurp();
    d.bubbleEl.style.display = 'block';
    d.bubbleShown = true;
  }

  function measure() {
    var zr = zone.getBoundingClientRect();
    var br = heroBtns.getBoundingClientRect();
    var edge = 47;
    if (zr.width > 0 && br.width > 0) edge = Math.min(90, Math.max(5, (br.right - zr.left) / zr.width * 100));
    var fs = Math.min(1, 36 / Math.max(60, zone.clientHeight - 94));
    var hr = house.getBoundingClientRect();
    var door = 6, doorIn = 6;
    if (zr.width > 0 && hr.width > 0) {
      doorPx = hr.left - zr.left + hr.width * 70 / 96; /* where dogs vanish: middle of the doorway */
      zoneW = zr.width;
      door = doorPx / zr.width * 100;
      doorInPx = doorPx - ENTER_SHIFT;
      doorIn = doorInPx / zr.width * 100;
    }
    var dw = 64 / Math.max(1, zr.width) * 100;
    /* phones: turn around just before the toolbar, which sits to the right of the dogs */
    var maxX = 90;
    if (mobileMQ && mobileMQ.matches && zr.width > 0) {
      maxX = Math.max(10, (toolsEl.getBoundingClientRect().left - zr.left - 8 - 63) / zr.width * 100);
    }
    return { edge: edge, fs: fs, door: door, doorIn: doorIn, dw: dw, maxX: maxX };
  }

  function step(d, m) {
    if (d.puff > 0) d.puff -= 1;

    if (d.n >= 3) {
      /* floating up: stuck under the buttons or free along the top */
      if (d.state !== 'walk') { d.state = 'walk'; d.op = 1; hideBubble(d); hideBone(d); }
      if (!d.mode) d.mode = d.x < m.edge ? 'stuck' : 'top';
      if (!reduce) {
        d.x += d.dir * 0.15;
        if (d.x < 2) { d.x = 2; d.dir = 1; }
        if (d.mode === 'stuck' && d.x >= m.edge) d.mode = 'top';
        if (d.x > m.maxX) { d.x = m.maxX; d.dir = -1; }
      }
      var cap = d.mode === 'stuck' ? m.fs : 1;
      d.f = reduce ? cap : Math.min(cap, d.f + 0.06);
      d.fr = 0;
    } else if (d.f > 0) {
      /* sinking back down: slower with more balloons left */
      var rate = d.n === 0 ? 0.06 : (d.n === 1 ? 0.04 : 0.02);
      d.f = reduce ? 0 : Math.max(0, d.f - rate);
      d.fr = 0;
    } else if (d.state === 'home') {
      /* walking to the door */
      if (!sleepMode) { d.state = 'walk'; }
      else if (reduce || Math.abs(m.doorIn - d.x) <= 0.9) {
        d.x = m.doorIn; d.fr = 0; d.hover = false; d.dir = -1; d.state = 'enter';
        if (reduce) d.state = 'asleep';
      } else {
        d.dir = m.doorIn > d.x ? 1 : -1;
        d.x += d.dir * 0.9;
        d.fr = 1 - d.fr;
      }
    } else if (d.state === 'enter') {
      /* walk left into the doorway; the render clips the dog at the door edge */
      d.dir = -1; d.fr = 1 - d.fr; d.x -= 0.9;
      if (d.x <= m.doorIn - m.dw) d.state = 'asleep';
    } else if (d.state === 'asleep') {
      d.fr = 0;
      if (!sleepMode && Date.now() >= d.wakeAt) { d.state = 'exit'; d.dir = 1; d.x = m.door - m.dw; }
    } else if (d.state === 'exit') {
      /* walk out of the doorway to the right */
      d.dir = 1; d.fr = 1 - d.fr; d.x += 0.9;
      if (d.x >= m.door) { d.x = m.door; d.state = 'walk'; }
    } else if (d.state === 'sit') {
      d.t -= TICK;
      d.fr = 1 - d.fr; /* tail wag */
      if (d.t <= 0) d.state = 'walk';
    } else if (d.state === 'eat') {
      d.t -= TICK;
      d.fr = 1 - d.fr; /* chomp */
      d.boneStage = Math.min(2, Math.floor((1 - d.t / EAT_MS) * 3));
      if (d.t <= 0) { if (Math.random() < BURP_CHANCE) startBurp(d); else d.state = 'walk'; }
    } else if (d.state === 'burp') {
      d.t -= TICK;
      d.fr = 0;
      if (d.t <= 0) { d.state = 'walk'; hideBubble(d); }
    } else if (sleepMode && d.state === 'walk') {
      /* a dog that was busy (sitting, eating) heads to the doghouse now */
      d.state = 'home';
      d.dir = m.doorIn > d.x ? 1 : -1;
    } else if (d.hover && tool !== 'cursor') {
      /* hold still while the pointer is over the dog with the hand or bone */
      d.fr = 0;
    } else if (!reduce) {
      d.x += d.dir * 0.7;
      if (d.x < 2) { d.x = 2; d.dir = 1; }
      if (d.x > m.maxX) { d.x = m.maxX; d.dir = -1; }
      if (Math.random() < 0.02) d.dir = -d.dir;
      d.fr = 1 - d.fr;
    }
    if (d.n < 3 && d.f === 0) d.mode = null;
    render(d);
  }

  for (var i = 0; i < starts.length; i++) {
    var dog = makeDog(i, starts[i]);
    dogs.push(dog);
    updateAria(dog);
    render(dog);
  }
  setTool('cursor');

  setInterval(function () {
    var m = measure();
    if (sleepMode && mobileMQ && mobileMQ.matches) wakeAllNow();
    var anyAsleep = false, someGoing = false;
    for (var j = 0; j < dogs.length; j++) {
      step(dogs[j], m);
      var st = dogs[j].state;
      if (st === 'asleep') anyAsleep = true;
      if (st === 'home' || st === 'enter') someGoing = true;
    }
    /* zzZ starts a moment after everyone is inside, and stops the instant the dogs are woken */
    var ready = sleepMode && anyAsleep && !someGoing;
    var now = Date.now();
    if (ready) { if (!zzzAt) zzzAt = now; } else { zzzAt = 0; }
    house.classList.toggle('sleeping', ready && now - zzzAt >= ZZZ_DELAY);
  }, TICK);

  /* ------------------------------------------------------------------ */
  /* DJ BOOTH                                */
  /* ------------------------------------------------------------------ */
  /* ================================================================== */
  /* TRACK LIST: edit this list to change the songs.                     */
  /*   song:   name shown on the deck                                    */
  /*   artist: shown in the footer credit                                */
  /*   file:   path to the mp3 in the audio folder                       */
  /*   color:  record color on the shelf                                 */
  /* ================================================================== */
  var TRACKS = [
    { song: 'A Night Full of Stars', artist: 'Montogoronto', file: 'audio/track01.mp3', color: '#ff3b3b' },
    { song: 'Pixel Dreams', artist: 'DjLofi', file: 'audio/track02.mp3', color: '#ff8a3d' },
    { song: 'Retro BGM', artist: 'Retro-BGM-Chan', file: 'audio/track03.mp3', color: '#ffd23d' },
    { song: 'Retro Arcade Game Music 2', artist: 'Monume', file: 'audio/track04.mp3', color: '#5cff7a' },
    { song: 'Arcade Beat', artist: 'NoCopyrightSound633', file: 'audio/track05.mp3', color: '#4d8bff' },
    { song: 'Retro 8-bit Happy Videogame Music', artist: 'NiKneT_Art', file: 'audio/track06.mp3', color: '#c13bff' }
  ];
  var REC = TRACKS.map(function (t, i) {
    return { id: i + 1, name: 'track 0' + (i + 1), song: t.song, src: t.file, c: t.color };
  });
  var creditsEl = document.getElementById('credits');
  if (creditsEl) {
    var seen = [];
    TRACKS.forEach(function (t) { if (t.artist && seen.indexOf(t.artist) < 0) seen.push(t.artist); });
    creditsEl.textContent = 'Mixer music from Pixabay: ' + seen.join(', ') + '.';
  }
  var DISC = 'M5 0h6v1h-6z M3 1h10v1h-10z M2 2h12v1h-12z M1 3h14v2h-14z M0 5h16v6h-16z M1 11h14v2h-14z M2 13h12v1h-12z M3 14h10v1h-10z M5 15h6v1h-6z';

  var S = { sel: 0, fade: 50, ov: '', a: { rec: 0, play: false, vol: 80, spd: 0, wait: false }, b: { rec: 0, play: false, vol: 80, spd: 0, wait: false } };

  /* PHONE PLAYER: iPhones ignore volume changes on a normal audio element and go quiet while its
     speed is changing. On touch devices each deck uses this Web Audio player instead. It has the
     same methods and events as an audio element, so the rest of the mixer code doesn't change. */
  var AC = window.AudioContext || window.webkitAudioContext;
  var USE_PHONE_PLAYER = !!(AC && window.fetch && window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches);
  var ctx = null;
  function audioCtx() {
    if (!ctx) {
      /* keep playing when the phone's silent switch is on, like a normal audio element does */
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
      ctx = new AC();
    }
    return ctx;
  }
  function PhonePlayer() {
    var subs = {}, src = '', buf = null, node = null, amp = null, job = 0;
    var vol = 1, rate = 1, pos = 0, t0 = 0;
    var p = { paused: true };
    function emit(n) { setTimeout(function () { (subs[n] || []).forEach(function (f) { f(); }); }, 0); }
    function here() { return node ? pos + (ctx.currentTime - t0) * rate : pos; }
    function stop() {
      if (!node) return;
      pos = here();
      node.onended = null;
      try { node.stop(); } catch (e) {}
      node.disconnect();
      node = null;
    }
    function start() {
      if (node || !buf || p.paused) return;
      if (!amp) { amp = ctx.createGain(); amp.gain.value = vol; amp.connect(ctx.destination); }
      if (pos >= buf.duration) pos = 0;
      node = ctx.createBufferSource();
      node.buffer = buf;
      node.playbackRate.value = rate;
      node.connect(amp);
      node.onended = function () { node = null; pos = 0; p.paused = true; emit('ended'); };
      t0 = ctx.currentTime;
      node.start(0, pos);
      emit('playing');
    }
    function fetchTrack() {
      var mine = ++job;
      fetch(src).then(function (r) {
        if (!r.ok) throw new Error('not found');
        return r.arrayBuffer();
      }).then(function (data) {
        return new Promise(function (ok, no) { audioCtx().decodeAudioData(data, ok, no); });
      }).then(function (b) {
        if (mine !== job) return; /* another record was loaded meanwhile */
        buf = b;
        emit('canplay');
        start();
      }).catch(function () {
        if (mine !== job) return;
        src = ''; p.paused = true;
        emit('error');
      });
    }
    p.addEventListener = function (n, f) { (subs[n] = subs[n] || []).push(f); };
    p.getAttribute = function () { return src || null; };
    p.removeAttribute = function () { stop(); job++; src = ''; buf = null; pos = 0; p.paused = true; };
    p.load = function () {};
    p.pause = function () { stop(); p.paused = true; };
    p.play = function () {
      var c = audioCtx();
      if (c.state !== 'running') c.resume();
      p.paused = false;
      if (buf) start(); else emit('waiting');
      return Promise.resolve();
    };
    Object.defineProperty(p, 'src', {
      get: function () { return src; },
      set: function (v) { p.removeAttribute(); src = new URL(v, location.href).href; fetchTrack(); }
    });
    Object.defineProperty(p, 'currentTime', {
      get: here,
      set: function (v) { var on = !!node; stop(); pos = v; if (on) start(); }
    });
    Object.defineProperty(p, 'volume', {
      get: function () { return vol; },
      set: function (v) { if (v === vol) return; vol = v; if (amp) amp.gain.setTargetAtTime(v, ctx.currentTime, 0.015); }
    });
    Object.defineProperty(p, 'playbackRate', {
      get: function () { return rate; },
      set: function (v) {
        if (v === rate) return;
        if (node) { pos = here(); t0 = ctx.currentTime; node.playbackRate.value = v; }
        rate = v;
      }
    });
    return p;
  }
  /* a phone call or the lock screen can suspend the sound: pick it back up on return */
  document.addEventListener('visibilitychange', function () {
    if (ctx && !document.hidden && ctx.state !== 'running' && (S.a.play || S.b.play)) ctx.resume();
  });

  var AUD = {};
  ['a', 'b'].forEach(function (k) {
    var au = USE_PHONE_PLAYER ? PhonePlayer() : new Audio();
    au.preload = 'none';
    try { au.preservesPitch = false; au.mozPreservesPitch = false; au.webkitPreservesPitch = false; } catch (e) {}
    au.addEventListener('waiting', function () { S[k].wait = true; renderDeck(k); });
    au.addEventListener('playing', function () { S[k].wait = false; renderDeck(k); });
    au.addEventListener('canplay', function () { S[k].wait = false; renderDeck(k); });
    au.addEventListener('ended', function () { S[k].play = false; S[k].wait = false; au.currentTime = 0; renderDeck(k); });
    au.addEventListener('error', function () { if (S[k].rec) { S[k].play = false; S[k].wait = false; S[k].err = true; renderDeck(k); } });
    AUD[k] = au;
  });
  function syncAudio(k) {
    var au = AUD[k], D = S[k], rec = recById(D.rec);
    if (!rec) { au.pause(); if (au.getAttribute('src')) { au.removeAttribute('src'); au.load(); } return; }
    var want = new URL(rec.src, location.href).href;
    if (au.src !== want) { au.src = rec.src; D.err = false; }
    au.volume = Math.max(0, Math.min(1, (D.vol / 100) * gain(k)));
    au.playbackRate = Math.max(0.5, Math.min(2, 1 + D.spd / 100));
    if (D.play && au.paused) {
      var pr = au.play();
      if (pr && pr.catch) pr.catch(function () { D.play = false; D.wait = false; renderDeck(k); });
    } else if (!D.play && !au.paused) {
      au.pause();
    }
  }

  function $(id) { return document.getElementById(id); }
  function recById(id) { for (var i = 0; i < REC.length; i++) if (REC[i].id === id) return REC[i]; return null; }
  function gain(k) {
    return k === 'a' ? (S.fade <= 50 ? 1 : (100 - S.fade) / 50) : (S.fade >= 50 ? 1 : S.fade / 50);
  }

  function renderDeck(k) {
    var D = S[k];
    var rec = recById(D.rec);
    var playing = D.play && !!rec;
    $(k + '-title').textContent = rec ? (D.err ? 'cannot load ' + rec.name : (D.wait && D.play ? 'loading...' : rec.song)) : 'empty: load a record';
    $(k + '-label').setAttribute('fill', rec ? rec.c : '#3a1a4d');
    var platter = $(k + '-platter');
    platter.className = playing ? 'spin' : '';
    platter.style.animationDuration = (2.4 / (1 + D.spd / 100)).toFixed(2) + 's';
    $(k + '-arm').style.transform = playing ? 'rotate(26deg)' : 'rotate(0deg)';
    var play = $(k + '-play');
    play.textContent = playing ? 'pause' : 'play';
    play.disabled = !rec;
    play.style.opacity = rec ? 1 : 0.45;
    var un = $(k + '-unload');
    un.disabled = !rec;
    un.style.opacity = rec ? 1 : 0.45;
    $(k + '-spdtxt').textContent = (D.spd > 0 ? '+' : '') + D.spd + '%';
    $(k + '-voltxt').textContent = D.vol + '%';
    var lit = playing ? Math.round((D.vol / 100) * gain(k) * 8) : 0;
    var ms = $(k + '-meters').children;
    for (var i = 0; i < ms.length; i++) ms[i].style.background = i < lit ? ACC : '#3a1a4d';
    $('deck-' + k).style.borderColor = S.ov === k ? '#ffffff' : '#5a2a73';
    syncAudio(k);
    renderNP();
  }
  function renderShelf() {
    var btns = $('shelf').children;
    for (var i = 0; i < btns.length; i++) {
      var sel = S.sel === REC[i].id;
      btns[i].setAttribute('aria-pressed', sel ? 'true' : 'false');
      btns[i].style.borderColor = sel ? '#ffffff' : '#5a2a73';
      btns[i].style.transform = sel ? 'translateY(-8px)' : 'none';
    }
  }
  function renderAll() { renderDeck('a'); renderDeck('b'); renderShelf(); }

  function loadRec(k, id) {
    S[k].rec = id;
    S[k].played = false;
    S[k].play = false;
    S[k].err = false;
    S[k].wait = false;
    renderDeck(k);
  }

  var shelf = $('shelf');
  REC.forEach(function (r) {
    var b = document.createElement('button');
    b.type = 'button';
    b.draggable = true;
    b.setAttribute('aria-label', 'Select ' + r.name);
    b.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:6px;width:88px;padding:6px 4px 4px;background:#1d0a2b;border:3px solid #5a2a73;color:#f6e9ff;font-family:VT323,monospace;font-size:21px;line-height:1.1;cursor:pointer';
    b.innerHTML = '<svg aria-hidden="true" viewBox="0 0 16 16" width="56" height="56" shape-rendering="crispEdges"><path fill="#0b0212" d="' + DISC + '"/><path fill="#5a2a73" d="M7 13h2v2h-2z"/><path fill="#ffffff" d="M7 1h2v2h-2z"/><path fill="' + r.c + '" d="M6 5h4v1h-4z M5 6h6v4h-6z M6 10h4v1h-4z"/><path fill="#0b0212" d="M7 7h2v2h-2z"/></svg><span>' + r.name + '</span>';
    b.addEventListener('click', function () { S.sel = S.sel === r.id ? 0 : r.id; renderShelf(); });
    b.addEventListener('dragstart', function (e) {
      if (e.dataTransfer) { e.dataTransfer.setData('text/plain', String(r.id)); e.dataTransfer.effectAllowed = 'move'; }
      setTimeout(function () { S.sel = r.id; renderShelf(); }, 0);
    });
    b.addEventListener('dragend', function () { S.ov = ''; renderAll(); });
    shelf.appendChild(b);
  });

  ['a', 'b'].forEach(function (k) {
    $(k + '-load').addEventListener('click', function () { if (S.sel) loadRec(k, S.sel); });
    $(k + '-play').addEventListener('click', function () { if (S[k].rec) { S[k].play = !S[k].play; if (S[k].play) S[k].played = true; renderDeck(k); } });
    $(k + '-unload').addEventListener('click', function () { S[k].rec = 0; S[k].played = false; S[k].play = false; S[k].wait = false; S[k].err = false; renderDeck(k); });
    $(k + '-spd').addEventListener('input', function (e) { S[k].spd = Number(e.target.value); renderDeck(k); });
    $(k + '-vol').addEventListener('input', function (e) { S[k].vol = Number(e.target.value); renderDeck(k); });
    var deck = $('deck-' + k);
    deck.addEventListener('dragover', function (e) {
      e.preventDefault();
      if (S.ov !== k) { S.ov = k; renderDeck(k); }
    });
    deck.addEventListener('drop', function (e) {
      e.preventDefault();
      var id = Number((e.dataTransfer && e.dataTransfer.getData('text/plain')) || S.sel);
      S.ov = '';
      if (recById(id)) { S.sel = id; loadRec(k, id); renderShelf(); } else { renderDeck(k); }
    });
  });
  $('fade').addEventListener('input', function (e) { S.fade = Number(e.target.value); renderDeck('a'); renderDeck('b'); });

  /* ------------------------------------------------------------------ */
  /* NOW PLAYING BAR: top of the site, shows once a loaded record has been played */
  /* ------------------------------------------------------------------ */
  var np = { el: $('np'), text: $('np-text'), btn: $('np-btn'), last: [] };
  var NP_PLAY = 'M1 0h2v11h-2z M3 1h2v9h-2z M5 2h2v7h-2z M7 3h1v5h-1z M8 4h1v3h-1z M9 5h1v1h-1z';
  var NP_PAUSE = 'M2 1h3v9h-3z M6 1h3v9h-3z';
  function isPlaying(k) { return S[k].play && !!recById(S[k].rec); }
  function npDecks() {
    var out = ['a', 'b'].filter(isPlaying);
    if (out.length) return out;
    return ['a', 'b'].filter(function (k) { return S[k].played && !!recById(S[k].rec); });
  }
  function renderNP() {
    if (!np.el) return;
    var playing = ['a', 'b'].filter(isPlaying);
    if (playing.length) np.last = playing;
    var ks = npDecks();
    var show = ks.length > 0;
    var t = ks.map(function (k) { return recById(S[k].rec).song; }).join(' X ');
    if (np.text.textContent !== t) np.text.textContent = t;
    var icon = playing.length ? 'pause' : 'play';
    if (np.btn.getAttribute('data-icon') !== icon) {
      np.btn.setAttribute('data-icon', icon);
      np.btn.innerHTML = '<svg aria-hidden="true" viewBox="0 0 11 11" width="22" height="22" shape-rendering="crispEdges" fill="currentColor"><path d="' + (playing.length ? NP_PAUSE : NP_PLAY) + '"/></svg>';
    }
    np.btn.setAttribute('aria-label', playing.length ? 'Pause the mixer' : 'Play the mixer');
    np.el.classList.toggle('on', playing.length > 0);
    if (np.el.hidden === !show) return;
    /* the bar pushes the page down, so scroll by the same amount to keep your place */
    var y = window.pageYOffset, before = $('mixer').getBoundingClientRect().top;
    np.el.hidden = !show;
    var moved = $('mixer').getBoundingClientRect().top - before;
    if (y > 0) window.scrollTo({ top: Math.max(0, y + moved), behavior: 'instant' });
  }
  np.btn.addEventListener('click', function () {
    var playing = ['a', 'b'].filter(isPlaying);
    var ks;
    if (playing.length) {
      ks = playing;
      ks.forEach(function (k) { S[k].play = false; });
    } else {
      ks = np.last.filter(function (k) { return !!recById(S[k].rec); });
      if (!ks.length) ks = npDecks();
      ks.forEach(function (k) { S[k].play = true; S[k].played = true; });
    }
    ks.forEach(renderDeck);
  });
  renderAll();
})();
