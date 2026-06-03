/* ══════════════════════════════════
   KAIQUE LEONAN — script.js
   Preloader · Cursor · Animations
   ══════════════════════════════════ */

/* ─ PRELOADER ─────────────────── */
(function () {
  const fill = document.getElementById('preFill');
  const pct  = document.getElementById('prePct');
  const pre  = document.getElementById('preloader');
  let n = 0;

  const tick = setInterval(() => {
    n += Math.random() * 18 + 4;
    if (n >= 100) {
      n = 100;
      clearInterval(tick);
      setTimeout(done, 300);
    }
    fill.style.width = n + '%';
    pct.textContent  = Math.floor(n);
  }, 80);

  function done() {
    pre.classList.add('done');
    document.body.classList.remove('is-loading');
    startCounters();
  }
})();

/* ─ CUSTOM CURSOR ─────────────── */
const cdot  = document.getElementById('cdot');
const cring = document.getElementById('cring');
let mx = -100, my = -100, rx = -100, ry = -100;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cdot.style.left = mx + 'px'; cdot.style.top = my + 'px';
});

(function animRing() {
  rx += (mx - rx) * 0.11;
  ry += (my - ry) * 0.11;
  cring.style.left = rx + 'px'; cring.style.top = ry + 'px';
  requestAnimationFrame(animRing);
})();

document.querySelectorAll('a, button, .ti-med, .iphone, .lgo, .sa-btn').forEach(el => {
  el.addEventListener('mouseenter', () => cring.classList.add('big'));
  el.addEventListener('mouseleave', () => cring.classList.remove('big'));
});

/* ─ NAV ───────────────────────── */
const nav = document.getElementById('nav');
const ham = document.querySelector('.nham');
const mob = document.getElementById('mobMenu');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

ham?.addEventListener('click', () => {
  mob.classList.toggle('open');
  const spans = ham.querySelectorAll('span');
  if (mob.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.transform = '';
  }
});

document.querySelectorAll('#mobMenu a').forEach(a => {
  a.addEventListener('click', () => {
    mob.classList.remove('open');
    ham.querySelectorAll('span').forEach(s => s.style.transform = '');
  });
});

/* ─ SCROLL PROGRESS ───────────── */
const progressBar = document.getElementById('progress');
window.addEventListener('scroll', () => {
  const max = document.body.scrollHeight - window.innerHeight;
  const pct = (window.scrollY / max) * 100;
  progressBar.style.width = pct + '%';
}, { passive: true });

/* ─ SCROLL REVEAL ─────────────── */
const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const delay = parseInt(e.target.dataset.d || '0');
      setTimeout(() => e.target.classList.add('vis'), delay);
      revObs.unobserve(e.target);
    }
  });
}, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('[data-r]').forEach(el => revObs.observe(el));

/* ─ COUNTERS ──────────────────── */
function startCounters() {
  document.querySelectorAll('.cnt').forEach(el => {
    const target = parseInt(el.dataset.n);
    let current = 0;
    const step = target / 40;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current);
    }, 40);
  });
}

/* ─ SERVICES ACCORDION ─────────── */
document.querySelectorAll('.sa').forEach(item => {
  item.querySelector('.sa-btn').addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.sa').forEach(s => s.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

/* ─ PARALLAX HERO ─────────────── */
window.addEventListener('scroll', () => {
  const sy = window.scrollY;
  const noise = document.querySelector('.hero-noise');
  if (noise) noise.style.transform = `translateY(${sy * 0.3}px)`;
  const name = document.getElementById('hname');
  if (name) name.style.transform = `translateY(${sy * 0.12}px)`;
}, { passive: true });

/* ─ IPHONE FLOAT ANIMATION ───── */
document.querySelectorAll('.iphone').forEach((ph, i) => {
  const amp    = 6 + i * 2;
  const speed  = 4000 + i * 700;
  const phaseO = i * 1.1;
  const vid    = ph.querySelector('video');
  const isMid  = ph.classList.contains('iphone-mid');
  const staticT = isMid ? 'scale(1.05)' : '';

  (function float() {
    if (vid && !vid.paused) {
      if (!ph.matches(':hover')) ph.style.transform = staticT;
    } else {
      const t = Date.now() / speed + phaseO;
      const y = (Math.sin(t * Math.PI * 2) * amp).toFixed(2);
      const tf = isMid
        ? `translateY(${y}px) scale(1.05)`
        : `translateY(${y}px) scale(1)`;
      if (!ph.matches(':hover')) ph.style.transform = tf;
    }
    requestAnimationFrame(float);
  })();
});

/* ─ MAGNETIC BUTTONS ──────────── */
document.querySelectorAll('.btn-g, .hcta').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r  = btn.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width  / 2);
    const dy = e.clientY - (r.top  + r.height / 2);
    btn.style.transform = `translate(${dx * 0.22}px, ${dy * 0.22}px)`;
  });
  btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
});

/* ─ LOGO HOVER GLOW ──────────── */
document.querySelectorAll('.lgo').forEach(lgo => {
  lgo.addEventListener('mousemove', e => {
    const r = lgo.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width  * 100).toFixed(1);
    const y = ((e.clientY - r.top)  / r.height * 100).toFixed(1);
    lgo.style.background = `radial-gradient(circle at ${x}% ${y}%, #1e1e1e, #0f0f0f)`;
  });
  lgo.addEventListener('mouseleave', () => { lgo.style.background = ''; });
});

/* ─ WORK CARD TILT ────────────── */
document.querySelectorAll('.tw').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - 0.5;
    const y = (e.clientY - r.top)  / r.height - 0.5;
    card.style.transform = `perspective(1200px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`;
    card.style.transition = 'transform .05s';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform .6s cubic-bezier(0.16,1,0.3,1)';
  });
});


/* ─ VIDEO PLAYER ─────────────── */
document.querySelectorAll('.iph-screen.has-video').forEach(screen => {
  const vid      = screen.querySelector('video');
  const playBtn  = screen.querySelector('.iph-playpause');
  const muteBtn  = screen.querySelector('.iph-mute');
  const icoPlay  = playBtn.querySelector('.ico-play');
  const icoPause = playBtn.querySelector('.ico-pause');
  const icoSound = muteBtn.querySelector('.ico-sound');
  const icoMuted = muteBtn.querySelector('.ico-muted');

  function syncUI() {
    icoPlay.style.display  = vid.paused ? '' : 'none';
    icoPause.style.display = vid.paused ? 'none' : '';
    icoSound.style.display = vid.muted  ? 'none' : '';
    icoMuted.style.display = vid.muted  ? '' : 'none';
  }

  playBtn.addEventListener('click', e => {
    e.stopPropagation();
    vid.paused ? vid.play() : vid.pause();
  });

  muteBtn.addEventListener('click', e => {
    e.stopPropagation();
    vid.muted = !vid.muted;
    syncUI();
  });

  vid.addEventListener('play',  syncUI);
  vid.addEventListener('pause', syncUI);
  syncUI();
});

/* ─ SMOOTH ANCHOR SCROLL ──────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
