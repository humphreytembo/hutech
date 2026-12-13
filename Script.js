(() => {
  'use strict';

  /* =====================================================================
     EDIT THIS SECTION: everything personal lives here.
     ===================================================================== */
  const CONFIG = {
    her: 'Taonga Musonda',
    him: 'Humphrey Tembo',

    // The day it started: new Date(year, monthIndex (0 = Jan), day)
    start: new Date(2021, 11, 22, 0, 0, 0),

    // Shown in the hero: "Our 6th anniversary"
    anniversaryLabel: '6th',

    // Our story (add, remove or change items freely)
    timeline: [
      { date: '22 December 2021', title: 'The day it began', text: 'The day I got to call you mine. I did not know it then, but my life changed for the better.' },
      { date: '2022', title: 'Learning each other', text: 'Our first year of laughing, learning and falling deeper every single day.' },
      { date: '2023', title: 'Growing together', text: 'Through busy days and long weeks, we kept choosing each other.' },
      { date: '2024', title: 'Stronger than ever', text: 'Every challenge only showed me how lucky I am to have you beside me.' },
      { date: '2025', title: 'Still my favourite person', text: 'Years in, and you are still the first person I want to tell everything to.' },
      { date: '2026', title: 'Six years of us', text: 'And I would choose you again, in every season, in every version of life.' }
    ],

    // Reasons (shown one by one when she taps the card)
    reasons: [
      'Your smile makes the hardest days feel light.',
      'You believe in me, even when I doubt myself.',
      'Your kindness reaches everyone you meet.',
      'You are my calm, my home, my best friend.',
      'The way you laugh is my favourite sound.',
      'You make ordinary moments feel special.',
      'You are strong, graceful and beautiful in every way.',
      'With you, the future looks bright.',
      'You love me exactly as I am.',
      'Because it is you, Taonga. It always has been.'
    ],

    // Photos: put your pictures in an "images" folder next to index.html.
    // Missing files show a pretty placeholder, so you can add them gradually.
    photos: [
      { src: 'images/photo1.jpg', caption: 'Where our story began' },
      { src: 'images/photo2.jpg', caption: 'My favourite smile' },
      { src: 'images/photo3.jpg', caption: 'Just us being us' },
      { src: 'images/photo4.jpg', caption: 'A day I never want to forget' },
      { src: 'images/photo5.jpg', caption: 'Laughing together' },
      { src: 'images/photo6.jpg', caption: 'Forever to go' }
    ],

    // The letter (blank line = new paragraph)
    letter:
`My dearest Taonga,

Six years ago, on the 22nd of December, my life gained its best chapter. Since that day you have been my joy, my peace and my greatest blessing.

Thank you for your patience, for your love, and for standing by me through every high and every low. Thank you for believing in my dreams when they were only ideas.

I promise to keep choosing you, to keep laughing with you, and to keep building a beautiful life with you, one day at a time.

Happy anniversary, my love. You are, and always will be, my favourite person.`,

    signature: 'Forever yours, Humphrey'
  };

  /* =====================================================================
     Helpers
     ===================================================================== */
  const $ = (s, el = document) => el.querySelector(s);
  const pad = n => String(n).padStart(2, '0');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =====================================================================
     Ambient hearts + confetti
     ===================================================================== */
  const heartsCanvas = $('#hearts');
  const hctx = heartsCanvas.getContext('2d');
  const confCanvas = $('#confetti');
  const cctx = confCanvas.getContext('2d');
  let W = 0, H = 0, dpr = 1;
  const hearts = [];
  const bits = [];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    [heartsCanvas, confCanvas].forEach(c => {
      c.width = W * dpr; c.height = H * dpr;
    });
    hctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resize);
  resize();

  function spawnHeart(x, y, burst) {
    hearts.push({
      x: x ?? Math.random() * W,
      y: y ?? H + 20,
      s: 8 + Math.random() * 18,
      vy: burst ? -(1 + Math.random() * 3) : -(0.25 + Math.random() * 0.6),
      vx: burst ? (Math.random() - 0.5) * 3 : (Math.random() - 0.5) * 0.3,
      a: burst ? 0.9 : 0.12 + Math.random() * 0.25,
      sway: Math.random() * Math.PI * 2,
      c: Math.random() > 0.5 ? '#f08aa6' : '#e9c98f'
    });
  }

  function confettiBurst(x, y, n = 120) {
    const colors = ['#f08aa6', '#ffd9de', '#e9c98f', '#ff5c8a', '#ffffff'];
    for (let i = 0; i < n; i++) {
      const ang = Math.random() * Math.PI * 2;
      const sp = 3 + Math.random() * 8;
      bits.push({
        x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 4,
        w: 5 + Math.random() * 6, h: 8 + Math.random() * 8,
        r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
        c: colors[(Math.random() * colors.length) | 0], life: 1
      });
    }
  }

  function celebrate() {
    const cx = W / 2;
    confettiBurst(cx, H * 0.45, 160);
    setTimeout(() => confettiBurst(W * 0.2, H * 0.55, 90), 250);
    setTimeout(() => confettiBurst(W * 0.8, H * 0.55, 90), 450);
    for (let i = 0; i < 26; i++) setTimeout(() => spawnHeart(cx + (Math.random() - 0.5) * 300, H * 0.6, true), i * 40);
  }

  function drawHeart(ctx, x, y, size) {
    ctx.beginPath();
    const t = size / 2;
    ctx.moveTo(x, y + t * 0.9);
    ctx.bezierCurveTo(x - t * 2, y - t * 0.2, x - t * 0.9, y - t * 1.6, x, y - t * 0.6);
    ctx.bezierCurveTo(x + t * 0.9, y - t * 1.6, x + t * 2, y - t * 0.2, x, y + t * 0.9);
    ctx.fill();
  }

  let lastSpawn = 0;
  function loop(ts) {
    hctx.clearRect(0, 0, W, H);
    if (!reduceMotion && ts - lastSpawn > 700 && hearts.length < 40) { spawnHeart(); lastSpawn = ts; }
    for (let i = hearts.length - 1; i >= 0; i--) {
      const h = hearts[i];
      h.sway += 0.02;
      h.x += h.vx + Math.sin(h.sway) * 0.3;
      h.y += h.vy;
      if (h.a > 0.5) h.a -= 0.008;
      hctx.globalAlpha = Math.max(h.a, 0);
      hctx.fillStyle = h.c;
      drawHeart(hctx, h.x, h.y, h.s);
      if (h.y < -30 || h.a <= 0) hearts.splice(i, 1);
    }
    hctx.globalAlpha = 1;

    cctx.clearRect(0, 0, W, H);
    for (let i = bits.length - 1; i >= 0; i--) {
      const b = bits[i];
      b.vy += 0.22; b.vx *= 0.99; b.x += b.vx; b.y += b.vy; b.r += b.vr; b.life -= 0.005;
      cctx.save();
      cctx.translate(b.x, b.y);
      cctx.rotate(b.r);
      cctx.globalAlpha = Math.max(b.life, 0);
      cctx.fillStyle = b.c;
      cctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
      cctx.restore();
      if (b.life <= 0 || b.y > H + 30) bits.splice(i, 1);
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  /* =====================================================================
     Intro + music
     ===================================================================== */
  const bgm = $('#bgm');
  const musicBtn = $('#musicBtn');
  const srcEl = bgm.querySelector('source');
  srcEl.addEventListener('error', () => { musicBtn.hidden = true; });

  function setMusicUI() { musicBtn.classList.toggle('playing', !bgm.paused); }
  musicBtn.addEventListener('click', () => {
    if (bgm.paused) bgm.play().catch(() => {}); else bgm.pause();
  });
  bgm.addEventListener('play', setMusicUI);
  bgm.addEventListener('pause', setMusicUI);

  function openIntro() {
    const intro = $('#intro');
    intro.classList.add('open');
    document.body.classList.remove('locked');
    musicBtn.hidden = false;
    bgm.volume = 0.6;
    bgm.play().catch(() => {});
    celebrate();
    setTimeout(() => intro.remove(), 1100);
  }
  $('#openBtn').addEventListener('click', openIntro);

  /* =====================================================================
     Time together + countdown
     ===================================================================== */
  const start = CONFIG.start;
  $('#heroKicker').textContent = `Our ${CONFIG.anniversaryLabel} anniversary`;

  function elapsed(from, to) {
    let y = to.getFullYear() - from.getFullYear();
    let m = to.getMonth() - from.getMonth();
    let d = to.getDate() - from.getDate();
    let h = to.getHours() - from.getHours();
    let mi = to.getMinutes() - from.getMinutes();
    let s = to.getSeconds() - from.getSeconds();
    if (s < 0) { s += 60; mi--; }
    if (mi < 0) { mi += 60; h--; }
    if (h < 0) { h += 24; d--; }
    if (d < 0) { d += new Date(to.getFullYear(), to.getMonth(), 0).getDate(); m--; }
    if (m < 0) { m += 12; y--; }
    return { y, m, d, h, mi, s };
  }

  function nextAnniversary(now) {
    const mo = start.getMonth(), da = start.getDate();
    let t = new Date(now.getFullYear(), mo, da);
    const endOfDay = new Date(now.getFullYear(), mo, da + 1);
    if (now >= endOfDay) t = new Date(now.getFullYear() + 1, mo, da);
    return t;
  }

  let celebratedToday = false;
  function tick() {
    const now = new Date();
    const e = elapsed(start, now);
    $('#cY').textContent = e.y;
    $('#cM').textContent = e.m;
    $('#cD').textContent = e.d;
    $('#cH').textContent = pad(e.h);
    $('#cMi').textContent = pad(e.mi);
    $('#cS').textContent = pad(e.s);
    const totalDays = Math.floor((now - start) / 864e5);
    $('#totalDays').textContent = `That is ${totalDays.toLocaleString()} days of loving you.`;

    const target = nextAnniversary(now);
    const isToday = now.getMonth() === start.getMonth() && now.getDate() === start.getDate();
    if (isToday) {
      $('#cdTitle').textContent = 'Today is our day';
      $('#cdBox').hidden = true;
      $('#cdNote').textContent = 'Happy anniversary, my love!';
      if (!celebratedToday) { celebratedToday = true; setTimeout(celebrate, 1500); }
    } else {
      const diff = Math.max(target - now, 0);
      const dd = Math.floor(diff / 864e5);
      const hh = Math.floor(diff / 36e5) % 24;
      const mm = Math.floor(diff / 6e4) % 60;
      const ss = Math.floor(diff / 1e3) % 60;
      $('#dD').textContent = dd;
      $('#dH').textContent = pad(hh);
      $('#dMi').textContent = pad(mm);
      $('#dS').textContent = pad(ss);
      $('#cdBox').hidden = false;
      $('#cdNote').textContent = `Another year of us is waiting on the ${start.getDate()}th of December, ${target.getFullYear()}.`;
    }
  }
  tick();
  setInterval(tick, 1000);

  /* =====================================================================
     Timeline
     ===================================================================== */
  const tl = $('#timeline');
  CONFIG.timeline.forEach(item => {
    const li = document.createElement('li');
    li.className = 't-item reveal';
    li.innerHTML = `<div class="t-card"><time>${item.date}</time><h4>${item.title}</h4><p>${item.text}</p></div>`;
    tl.appendChild(li);
  });

  /* =====================================================================
     Reasons
     ===================================================================== */
  const rCard = $('#reasonCard');
  let rIndex = -1;
  const order = CONFIG.reasons.map((_, i) => i);
  rCard.addEventListener('click', () => {
    rIndex = (rIndex + 1) % order.length;
    rCard.classList.remove('flip');
    void rCard.offsetWidth;
    rCard.classList.add('flip');
    setTimeout(() => {
      $('#reasonText').textContent = CONFIG.reasons[order[rIndex]];
      $('#reasonCount').textContent = `${rIndex + 1} of ${order.length}. Tap for the next one.`;
    }, reduceMotion ? 0 : 220);
    const r = rCard.getBoundingClientRect();
    for (let i = 0; i < 6; i++) spawnHeart(r.left + Math.random() * r.width, r.top + r.height / 2, true);
    if (rIndex === order.length - 1) confettiBurst(r.left + r.width / 2, r.top + r.height / 2, 80);
  });

  /* =====================================================================
     Gallery + lightbox
     ===================================================================== */
  const grid = $('#galleryGrid');
  const lb = $('#lightbox');

  function mediaFor(photo, ratio) {
    const img = new Image();
    img.src = photo.src;
    img.alt = photo.caption;
    img.loading = 'lazy';
    img.addEventListener('error', () => {
      const ph = document.createElement('div');
      ph.className = 'ph';
      ph.style.aspectRatio = ratio;
      ph.innerHTML = `<div><span>♥</span>${photo.caption}</div>`;
      img.replaceWith(ph);
    });
    return img;
  }

  const ratios = ['3 / 4', '1 / 1', '4 / 5', '1 / 1', '3 / 4', '4 / 3'];
  CONFIG.photos.forEach((p, i) => {
    const b = document.createElement('button');
    b.className = 'shot';
    b.setAttribute('aria-label', `Open photo: ${p.caption}`);
    b.appendChild(mediaFor(p, ratios[i % ratios.length]));
    const cap = document.createElement('span');
    cap.className = 'cap';
    cap.textContent = p.caption;
    b.appendChild(cap);
    b.addEventListener('click', () => openLightbox(p));
    grid.appendChild(b);
  });

  function openLightbox(p) {
    const media = $('#lbMedia');
    media.innerHTML = '';
    media.appendChild(mediaFor(p, '4 / 3'));
    $('#lbCaption').textContent = p.caption;
    lb.hidden = false;
    $('#lbClose').focus();
  }
  function closeLightbox() { lb.hidden = true; }
  $('#lbClose').addEventListener('click', closeLightbox);
  lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

  /* =====================================================================
     Letter (typewriter)
     ===================================================================== */
  const letterText = $('#letterText');
  const letterSign = $('#letterSign');
  let typed = false;

  function typeLetter() {
    if (typed) return;
    typed = true;
    if (reduceMotion) {
      letterText.textContent = CONFIG.letter;
      letterSign.textContent = CONFIG.signature;
      return;
    }
    let i = 0;
    letterText.classList.add('typing');
    (function step() {
      i += 2;
      letterText.textContent = CONFIG.letter.slice(0, i);
      if (i < CONFIG.letter.length) {
        const ch = CONFIG.letter[i - 1];
        setTimeout(step, ch === '.' || ch === ',' || ch === '\n' ? 140 : 26);
      } else {
        letterText.classList.remove('typing');
        letterSign.textContent = CONFIG.signature;
      }
    })();
  }

  /* =====================================================================
     The question
     ===================================================================== */
  const yesBtn = $('#yesBtn');
  const noBtn = $('#noBtn');

  function dodge() {
    if (!noBtn.classList.contains('run')) {
      const r = noBtn.getBoundingClientRect();
      noBtn.classList.add('run');
      noBtn.style.left = r.left + 'px';
      noBtn.style.top = r.top + 'px';
    }
    requestAnimationFrame(() => {
      const bw = noBtn.offsetWidth, bh = noBtn.offsetHeight;
      noBtn.style.left = (16 + Math.random() * (window.innerWidth - bw - 32)) + 'px';
      noBtn.style.top = (16 + Math.random() * (window.innerHeight - bh - 32)) + 'px';
    });
    const scale = Math.min(parseFloat(yesBtn.dataset.scale || 1) + 0.08, 1.5);
    yesBtn.dataset.scale = scale;
    yesBtn.style.transform = `scale(${scale})`;
  }
  noBtn.addEventListener('mouseenter', dodge);
  noBtn.addEventListener('touchstart', e => { e.preventDefault(); dodge(); }, { passive: false });
  noBtn.addEventListener('click', dodge);

  yesBtn.addEventListener('click', () => {
    noBtn.hidden = true;
    yesBtn.disabled = true;
    yesBtn.textContent = 'Forever and always';
    $('#yesMsg').hidden = false;
    celebrate();
    setTimeout(celebrate, 900);
  });

  $('#replayBtn').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    setTimeout(celebrate, 400);
  });

  /* =====================================================================
     Scroll reveal
     ===================================================================== */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      if (en.target.id === 'letter') typeLetter();
      io.unobserve(en.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();