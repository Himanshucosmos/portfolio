// ─── Theme & Avatar State ───
const html = document.documentElement;
const THEME_ORDER = ['light', 'dusk', 'dark'];
let savedTheme = localStorage.getItem('theme') || 'light';
if (!THEME_ORDER.includes(savedTheme)) savedTheme = 'light';
html.setAttribute('data-theme', savedTheme);
let musicOn = false;

// Keep the page behind any open modal or sheet from scrolling.
window.syncScrollLock = function () {
  const mobileWallOpen = window.innerWidth <= 720 && Boolean(document.querySelector('#wall-popover.open'));
  const anyOpen = Boolean(document.querySelector('.qs-sheet-backdrop.open, .drink-lightbox-backdrop.open, .cmdk-backdrop.open')) || mobileWallOpen;
  document.documentElement.classList.toggle('modal-open', anyOpen);
  document.body.classList.toggle('modal-open', anyOpen);
};

const avatars = [
  'pfp.jpg',
  'Canute.jpg', 'Roy Mustang #126.jpg', '𝙅𝙞𝙣.jpg', 'Canute-2.jpg',
  '231497.jpg', '@Theplugisshogun.jpg', '#GGHimSELF #GG _^^_.jpeg',
  ' -2.jpg', ' -3.jpg', ' -4.jpg', ' -5.jpg', ' .jpg'
];

let avatarIndex = 0;

function applyAvatar() {
  const img = document.querySelector('#themeToggle img');
  if (img) {
    img.src = encodeURIComponent(avatars[avatarIndex]);
  }
}

applyAvatar();

const avatarWrap = document.getElementById('themeToggle');
const themeSwitchBtn = document.getElementById('themeSwitchBtn');

let vinylIrisRing = null;
let activeViewTransition = null;

function ensureVinylRing() {
  if (vinylIrisRing && document.body.contains(vinylIrisRing)) return vinylIrisRing;
  const el = document.createElement('div');
  el.className = 'vinyl-iris-ring';
  el.setAttribute('aria-hidden', 'true');
  document.body.appendChild(el);
  vinylIrisRing = el;
  return el;
}

function toggleTheme(event) {
  const curr = html.getAttribute('data-theme') || 'light';
  const next = THEME_ORDER[(THEME_ORDER.indexOf(curr) + 1) % THEME_ORDER.length];

  const applyNext = () => {
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeUI();
  };

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    applyNext();
    return;
  }

  const triggerEl = document.getElementById('themeSwitchBtn');
  let ox = window.innerWidth - 64;
  let oy = 32;
  if (event && typeof event.clientX === 'number' && event.clientX > 0) {
    ox = event.clientX;
    oy = event.clientY;
  } else if (triggerEl) {
    const rect = triggerEl.getBoundingClientRect();
    ox = rect.left + rect.width / 2;
    oy = rect.top + rect.height / 2;
  }
  const maxR = Math.hypot(Math.max(ox, window.innerWidth - ox), Math.max(oy, window.innerHeight - oy)) + 40;
  const duration = window.innerWidth <= 720 ? 640 : 780;

  const grooveColor = next === 'light'
    ? 'rgba(31, 76, 224, 0.54)'
    : next === 'dusk'
      ? 'rgba(168, 194, 240, 0.55)'
      : 'rgba(184, 201, 235, 0.56)';
  const rimColor = next === 'dark'
    ? 'rgba(182, 42, 62, 0.78)'
    : grooveColor;

  if (typeof document.startViewTransition === 'function') {
    const ring = ensureVinylRing();
    html.style.setProperty('--vt-x', ox + 'px');
    html.style.setProperty('--vt-y', oy + 'px');
    html.style.setProperty('--vt-r', maxR + 'px');
    html.style.setProperty('--vt-dur', duration + 'ms');
    html.style.setProperty('--vt-groove', grooveColor);
    html.style.setProperty('--vt-rim', rimColor);
    ring.style.left = (ox - maxR) + 'px';
    ring.style.top = (oy - maxR) + 'px';
    ring.style.width = (maxR * 2) + 'px';
    ring.style.height = (maxR * 2) + 'px';
    html.classList.add('vinyl-iris-active');

    if (activeViewTransition) {
      try { activeViewTransition.skipTransition(); } catch (e) {}
      activeViewTransition = null;
    }

    let vt;
    try {
      vt = document.startViewTransition(() => {
        applyNext();
      });
    } catch (e) {
      html.classList.remove('vinyl-iris-active');
      applyNext();
      return;
    }

    activeViewTransition = vt;
    if (vt.ready && typeof vt.ready.catch === 'function') vt.ready.catch(() => {});
    if (vt.updateCallbackDone && typeof vt.updateCallbackDone.catch === 'function') vt.updateCallbackDone.catch(() => {});
    vt.finished
      .catch(() => {})
      .finally(() => {
        if (activeViewTransition === vt) {
          activeViewTransition = null;
          html.classList.remove('vinyl-iris-active');
          if (vinylIrisRing) {
            vinylIrisRing.remove();
            vinylIrisRing = null;
          }
        }
      });
  } else {
    applyNext();
  }
}

if (avatarWrap) {
  avatarWrap.addEventListener('click', () => {
    avatarIndex = (avatarIndex + 1) % avatars.length;
    applyAvatar();
  });
}

if (themeSwitchBtn) {
  themeSwitchBtn.addEventListener('click', toggleTheme);
}

// ─── Dynamic State-Reactive Favicon ───
const faviconBaseImg = new Image();
faviconBaseImg.src = 'pfp.jpg';

function updateDynamicFavicon() {
  const link = document.querySelector('link[rel="icon"]');
  if (!link || !faviconBaseImg.complete || !faviconBaseImg.naturalWidth) return;

  const size = 64;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (!ctx) return;

  const theme = html.getAttribute('data-theme') || 'light';
  ctx.save();
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 2 - 2, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();

  const sw = faviconBaseImg.naturalWidth;
  const sh = faviconBaseImg.naturalHeight;
  const side = Math.min(sw, sh);
  const sy = Math.max(0, (sh - side) * 0.25);
  ctx.drawImage(faviconBaseImg, (sw - side) / 2, sy, side, side, 0, 0, size, size);
  ctx.restore();

  // Outer theme-matched ring
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 2 - 2.5, 0, Math.PI * 2);
  ctx.lineWidth = 4;
  ctx.strokeStyle = theme === 'dark' ? '#b8c9eb' : theme === 'dusk' ? '#a8c2f0' : '#1f4ce0';
  ctx.stroke();

  // 4-point star glint (brighter/warm when music is playing)
  const sx = 51;
  const syStar = 13;
  const r = musicOn ? 9 : 7;
  ctx.beginPath();
  ctx.moveTo(sx, syStar - r);
  ctx.lineTo(sx + 2.2, syStar - 2.2);
  ctx.lineTo(sx + r, syStar);
  ctx.lineTo(sx + 2.2, syStar + 2.2);
  ctx.lineTo(sx, syStar + r);
  ctx.lineTo(sx - 2.2, syStar + 2.2);
  ctx.lineTo(sx - r, syStar);
  ctx.lineTo(sx - 2.2, syStar - 2.2);
  ctx.closePath();
  ctx.fillStyle = musicOn ? '#c2d6ff' : '#f5f8ff';
  ctx.fill();
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = theme === 'dark' ? '#16181d' : theme === 'dusk' ? '#262a34' : '#0e1424';
  ctx.stroke();

  try {
    link.href = c.toDataURL('image/png');
  } catch (e) {}
}

faviconBaseImg.onload = updateDynamicFavicon;

function updateThemeUI() {
  const theme = html.getAttribute('data-theme') || 'light';
  const pill = document.getElementById('themeModeLabel');
  if (pill) {
    pill.textContent = theme === 'dark' ? 'halide' : theme === 'dusk' ? 'titanium' : 'blueberry';
  }
  const switchLabel = document.getElementById('themeSwitchLabel');
  const switchIcon = document.querySelector('#themeSwitchBtn .theme-switch-icon');
  if (switchLabel) {
    switchLabel.textContent = theme === 'dark' ? 'night' : theme === 'dusk' ? 'dusk' : 'light';
  }
  if (switchIcon) {
    switchIcon.textContent = theme === 'dark' ? '☾' : theme === 'dusk' ? '◐' : '☀';
  }
  updateDynamicFavicon();
}
updateThemeUI();

// ─── 3D Rotating ASCII Planet & Cowboy Bebop Orbital Choreography (Hero) ───
let celestialRaf = null;
let celestialCleanup = null;
let spiralMode = false;
let triggerSpiralIgnition = null;

function syncCoreDrillButtons() {
  const btn = document.getElementById('coreDrillToggle');
  if (!btn) return;
  btn.classList.toggle('active', spiralMode);
  btn.setAttribute('aria-pressed', String(spiralMode));
  btn.title = spiralMode
    ? 'Return to Cowboy Bebop Orbit'
    : 'Ignite Core Drill (Spiral Galaxy Mode)';
  const lbl = btn.querySelector('.core-drill-label');
  if (lbl) lbl.textContent = spiralMode ? 'LAGANN' : 'DRILL';
}

window.toggleSpiralMode = function (forceState) {
  const next = typeof forceState === 'boolean' ? forceState : !spiralMode;
  spiralMode = next;
  syncCoreDrillButtons();
  if (!document.getElementById('celestialCanvas')) {
    if (typeof navigateTo === 'function') navigateTo('index.html');
    return;
  }
  if (typeof triggerSpiralIgnition === 'function') {
    triggerSpiralIgnition();
  }
};

window.initCelestialCanvas = function () {
  if (celestialRaf) {
    cancelAnimationFrame(celestialRaf);
    celestialRaf = null;
  }
  if (celestialCleanup) {
    celestialCleanup();
    celestialCleanup = null;
  }

  const canvas = document.getElementById('celestialCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    if (!canvas.parentElement) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    width = Math.max(240, rect.width);
    height = Math.max(240, rect.height);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();

  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;
  let isHoveringSphere = false;
  let boost = 0;
  let sonarPulse = -1;
  let quoteIndex = 0;

  const bebopQuotes = [
    'SEE YOU SPACE COWBOY...',
    '3, 2, 1, LET\'S JAM.',
    'WHATEVER HAPPENS, HAPPENS.',
    'EASY COME, EASY GO.'
  ];

  const spiralQuotes = [
    'PIERCE THE HEAVENS.',
    'ROW, ROW, FIGHT THE POWER.',
    'WHO THE HELL DO YOU THINK I AM?',
    'BELIEVE IN THE ME THAT BELIEVES IN YOU.'
  ];

  let spiralBlend = spiralMode ? 1 : 0;

  triggerSpiralIgnition = () => {
    boost = 1.0;
    sonarPulse = 0.0;
    quoteIndex = (quoteIndex + 1) % spiralQuotes.length;
  };

  function getSphereCenter() {
    return {
      cx: width * 0.52,
      cy: height * 0.49,
      R: Math.min(width, height) * 0.265
    };
  }

  const onMove = (e) => {
    targetX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 0.72;
    targetY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 0.52;

    const rect = canvas.getBoundingClientRect();
    const { cx, cy, R } = getSphereCenter();
    const lx = e.clientX - rect.left - cx;
    const ly = e.clientY - rect.top - cy;
    isHoveringSphere = (lx * lx + ly * ly) <= Math.pow(R * 1.82, 2);
  };

  const heroSection = canvas.closest('.space-hero') || canvas.parentElement;

  // Hero scroll fraction (0..1): measured on passive scroll/resize, eased in render()
  const prefersReducedMotion = typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let heroHeight = 1;
  let heroScrollTarget = 0;
  let heroScroll = 0;

  const measureHero = () => {
    if (!heroSection) {
      heroHeight = 1;
      return;
    }
    heroHeight = Math.max(1, heroSection.offsetHeight || 1);
  };
  const onHeroScroll = () => {
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    heroScrollTarget = Math.min(1, Math.max(0, y / heroHeight));
  };
  measureHero();
  onHeroScroll();
  window.addEventListener('scroll', onHeroScroll, { passive: true });
  window.addEventListener('resize', measureHero, { passive: true });

  let lastPointerX = null;
  let lastPointerY = null;
  const onHeroPointerDown = (e) => {
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
  };

  const onHeroClick = (e) => {
    if (e.target.closest('a, button, .role-strip')) return;
    const px = (e.clientX || lastPointerX || 0);
    const py = (e.clientY || lastPointerY || 0);
    if (!px && !py) return;
    const rect = canvas.getBoundingClientRect();
    const { cx, cy, R } = getSphereCenter();
    const lx = px - rect.left - cx;
    const ly = py - rect.top - cy;
    if ((lx * lx + ly * ly) <= Math.pow(R * 1.95, 2)) {
      boost = 1.0;
      sonarPulse = 0.0;
      quoteIndex = (quoteIndex + 1) % bebopQuotes.length;
    }
  };

  const onCoreDrillClick = (e) => {
    e.stopPropagation();
    window.toggleSpiralMode();
  };

  syncCoreDrillButtons();
  const coreDrillBtn = document.getElementById('coreDrillToggle');
  if (coreDrillBtn) {
    coreDrillBtn.addEventListener('click', onCoreDrillClick);
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', onMove, { passive: true });
  if (heroSection) {
    heroSection.addEventListener('click', onHeroClick);
    heroSection.addEventListener('pointerdown', onHeroPointerDown, { passive: true });
  }

  celestialCleanup = () => {
    window.removeEventListener('resize', resize);
    window.removeEventListener('mousemove', onMove);
    window.removeEventListener('scroll', onHeroScroll);
    window.removeEventListener('resize', measureHero);
    if (heroSection) {
      heroSection.removeEventListener('click', onHeroClick);
      heroSection.removeEventListener('pointerdown', onHeroPointerDown);
    }
    if (coreDrillBtn) {
      coreDrillBtn.removeEventListener('click', onCoreDrillClick);
    }
  };

  // Astral Gate dual ring points + calibration sectors
  const outerGatePts = [];
  for (let i = 0; i < 120; i++) {
    const a = (i / 120) * Math.PI * 2;
    // Leave 3 subtle Astral Gate sector breaks
    const sectorMod = (i % 40);
    if (sectorMod === 0 || sectorMod === 1) continue;
    outerGatePts.push({
      x: Math.cos(a) * 1.62,
      y: 0,
      z: Math.sin(a) * 1.62,
      tick: i % 10 === 0,
      cardinal: i % 30 === 2
    });
  }

  const innerRingPts = [];
  for (let i = 0; i < 96; i++) {
    const a = (i / 96) * Math.PI * 2;
    innerRingPts.push({
      x: Math.cos(a) * 1.37,
      y: 0,
      z: Math.sin(a) * 1.37,
      tick: i % 12 === 0
    });
  }

  // Inclined reconnaissance track for distant Bebop gate beacon
  const beaconTrackPts = [];
  for (let i = 0; i < 64; i++) {
    const a = (i / 64) * Math.PI * 2;
    beaconTrackPts.push({
      x: Math.cos(a) * 1.48,
      y: Math.sin(a) * 0.72,
      z: Math.sin(a) * 1.28
    });
  }

  // Subtle ambient starfield
  const bgStars = Array.from({ length: 24 }, (_, i) => ({
    x: ((i * 73 + 17) % 100) / 100,
    y: ((i * 41 + 23) % 100) / 100,
    phase: i * 0.85,
    star: i % 5 === 0
  }));

  const ASCII_RAMP = '·:-=+*#%@';
  let spin = 0;
  let shipAngle = 0.65;
  let beaconAngle = 3.8;
  let musicBloom = 0;
  let audioBass = 0;
  let audioTreble = 0;

  function render() {
    if (!document.body.contains(canvas)) {
      if (celestialCleanup) {
        celestialCleanup();
        celestialCleanup = null;
      }
      celestialRaf = null;
      return;
    }

    boost = Math.max(0, boost - 0.014);
    if (sonarPulse >= 0) {
      sonarPulse += 0.026;
      if (sonarPulse > 1) sonarPulse = -1;
    }

    spiralBlend += ((spiralMode ? 1 : 0) - spiralBlend) * 0.065;

    const motionAmp = prefersReducedMotion ? 0.3 : 1;
    const waveAmp = prefersReducedMotion ? 0.35 : 1;
    const waveT = performance.now() * 0.001 * waveAmp;

    heroScroll += (heroScrollTarget - heroScroll) * 0.09;
    const scrollEff = heroScroll * motionAmp;
    musicBloom += ((musicOn ? 1 : 0) - musicBloom) * 0.045;

    const energy = musicOn && typeof window.getIpodAudioEnergy === 'function'
      ? window.getIpodAudioEnergy()
      : null;
    const energyActive = Boolean(energy && energy.active);
    const targetBass = energyActive ? Math.max(0, Math.min(1, energy.bass || 0)) : 0;
    const targetTreble = energyActive ? Math.max(0, Math.min(1, energy.treble || 0)) : 0;
    audioBass += (targetBass - audioBass) * 0.075;
    audioTreble += (targetTreble - audioTreble) * 0.075;
    const bassPulse = prefersReducedMotion ? 0 : audioBass * 0.045;
    const trebleGlow = prefersReducedMotion ? 0 : audioTreble * 0.06;

    const baseRate = (musicOn ? 0.0062 : 0.0034) + spiralBlend * 0.0032;
    spin += (baseRate + boost * 0.008) * (prefersReducedMotion ? 0.4 : 1);
    shipAngle += ((musicOn ? 0.021 : 0.0145) + spiralBlend * 0.0055 + boost * 0.032) * (prefersReducedMotion ? 0.4 : 1);
    beaconAngle -= 0.0075 * (prefersReducedMotion ? 0.4 : 1);

    mouseX += (targetX - mouseX) * 0.06;
    mouseY += (targetY - mouseY) * 0.06;

    ctx.clearRect(0, 0, width, height);

    const theme = html.getAttribute('data-theme') || 'light';
    const isDark = theme !== 'light';
    const ink = theme === 'dark'
      ? 'rgba(245, 242, 235, '
      : theme === 'dusk'
        ? 'rgba(244, 241, 234, '
        : 'rgba(31, 76, 224, ';
    const peri = theme === 'dark'
      ? 'rgba(196, 212, 242, '
      : theme === 'dusk'
        ? 'rgba(202, 220, 250, '
        : 'rgba(86, 120, 234, ';
    const cobalt = theme === 'dark'
      ? 'rgba(142, 152, 170, '
      : theme === 'dusk'
        ? 'rgba(154, 178, 224, '
        : 'rgba(42, 53, 82, ';
    const crimson = isDark ? 'rgba(255, 83, 73, ' : 'rgba(217, 72, 59, ';
    const emerald = isDark ? 'rgba(66, 226, 152, ' : 'rgba(12, 134, 82, ';
    const mechBody = isDark ? '#d9413b' : '#a82336';
    const mechTrim = isDark ? '#f5efe6' : '#fff5f3';
    const mechCore = isDark ? '#42e298' : '#0c8652';
    const mechArmorDark = isDark ? '#252834' : '#322b3e';
    const crimsonBody = isDark ? '#ff5349' : '#d9483b';
    const crimsonHighlight = isDark ? '#ffd8d2' : '#fff5f3';
    const canopyColor = theme === 'dark' ? '#b8c9eb' : theme === 'dusk' ? '#a8c2f0' : '#1f4ce0';
    const flameColor = isDark ? '#ffb86c' : '#e0533c';

    const baseCenter = getSphereCenter();
    const cx = baseCenter.cx;
    // Orbital departure: sphere recedes upward and contracts gently as the hero scrolls away
    const cy = baseCenter.cy - scrollEff * height * 0.06;
    const R = baseCenter.R * (1 - scrollEff * 0.14);

    if (theme === 'light') {
      const aura = ctx.createRadialGradient(cx, cy, R * 0.15, cx, cy, R * 2.05);
      aura.addColorStop(0, 'rgba(31, 76, 224, 0.14)');
      aura.addColorStop(0.55, 'rgba(146, 178, 255, 0.05)');
      aura.addColorStop(1, 'rgba(252, 253, 255, 0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, width, height);
    }

    // 1. Twinkling Background Stars (soft rhythmic shimmer while music plays)
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    bgStars.forEach((s) => {
      const shimmer = s.star
        ? musicBloom * waveAmp * 0.22 * (0.5 + 0.5 * Math.sin(waveT * 1.6 + s.phase)) + bassPulse * 0.85 + trebleGlow
        : 0;
      const a = Math.min(0.9, 0.16 + 0.30 * Math.sin(spin * 26 + s.phase) + shimmer);
      ctx.fillStyle = (s.star ? peri : ink) + a.toFixed(2) + ')';
      ctx.fillText(s.star ? '✦' : '·', s.x * width, s.y * height);
    });

    // Axial tilt + smooth interactive cursor orientation (+ subtle scroll tilt)
    const yaw = spin + mouseX * 0.85;
    const pitch = 0.38 + mouseY * 0.42 + scrollEff * 0.30;
    const roll = -0.25;
    const cosY = Math.cos(yaw), sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch), sinP = Math.sin(pitch);
    const cosR = Math.cos(roll), sinR = Math.sin(roll);

    // Project 3D point in planet/orbital frame -> screen-normalized (x, y, z)
    function project(px, py, pz, applySpin = true, customYaw = 0) {
      let x = px, y = py, z = pz;
      if (applySpin) {
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        x = x1;
        z = z1;
      } else if (customYaw !== 0) {
        const cyw = Math.cos(customYaw), syw = Math.sin(customYaw);
        const x1 = x * cyw - z * syw;
        const z1 = x * syw + z * cyw;
        x = x1;
        z = z1;
      }
      const y2 = y * cosP - z * sinP;
      const z2 = y * sinP + z * cosP;
      y = y2;
      z = z2;
      const x3 = x * cosR - y * sinR;
      const y3 = x * sinR + y * cosR;
      return { x: x3, y: y3, z };
    }

    // Exact inverse transpose from screen-unit normal -> spinning planet local coords
    function invProjectNormal(nx, ny, nz) {
      const x1 = nx * cosR + ny * sinR;
      const y2 = -nx * sinR + ny * cosR;
      const y3 = y2 * cosP + nz * sinP;
      const z1 = -y2 * sinP + nz * cosP;
      const x = x1 * cosY + z1 * sinY;
      const z = -x1 * sinY + z1 * cosY;
      return { x, y: y3, z };
    }

    function isBehindSphere(p) {
      return p.z < 0 && (p.x * p.x + p.y * p.y) < 0.99;
    }

    function projToScreen(p) {
      return { x: cx + p.x * R, y: cy + p.y * R, z: p.z };
    }

    // Helper: Swordfish II orbital position (in ring plane with gentle banking weave)
    function getShipOrbPos(ang) {
      const rad = 1.50 + Math.sin(ang * 2) * 0.03 + boost * 0.04;
      return {
        x: Math.cos(ang) * rad,
        y: Math.sin(ang * 2) * 0.055,
        z: Math.sin(ang) * rad
      };
    }

    // Compute Swordfish II 3D position + tangent basis
    const shipP3 = getShipOrbPos(shipAngle);
    const shipAhead3 = getShipOrbPos(shipAngle + 0.025);
    const shipBehind3 = getShipOrbPos(shipAngle - 0.025);
    const shipCenterProj = project(shipP3.x, shipP3.y, shipP3.z, false);

    // Local forward vector in ring frame
    let fx = shipAhead3.x - shipBehind3.x;
    let fy = shipAhead3.y - shipBehind3.y;
    let fz = shipAhead3.z - shipBehind3.z;
    const fLen = Math.hypot(fx, fy, fz) || 1;
    fx /= fLen; fy /= fLen; fz /= fLen;

    // Outward radial vector ~ ship's lateral wing plane, tilted slightly into turn (bank)
    let rx = shipP3.x, ry = shipP3.y, rz = shipP3.z;
    const rLen = Math.hypot(rx, ry, rz) || 1;
    rx /= rLen; ry /= rLen; rz /= rLen;
    // Dorsal up = cross(forward, radial)
    let ux = fy * rz - fz * ry;
    let uy = fz * rx - fx * rz;
    let uz = fx * ry - fy * rx;
    const uLen = Math.hypot(ux, uy, uz) || 1;
    ux /= uLen; uy /= uLen; uz /= uLen;

    // Roll wing inward toward planet for cinematic cornering bank (~26 deg)
    const bank = 0.44;
    const cosB = Math.cos(bank), sinB = Math.sin(bank);
    const wx = rx * cosB + ux * sinB;
    const wy = ry * cosB + uy * sinB;
    const wz = rz * cosB + uz * sinB;
    const dx = -rx * sinB + ux * cosB;
    const dy = -ry * sinB + uy * cosB;
    const dz = -rz * sinB + uz * cosB;

    function shipVertex(fwd, wing, dorsal) {
      const scale = 0.21;
      const vx = shipP3.x + (fx * fwd + wx * wing + dx * dorsal) * scale;
      const vy = shipP3.y + (fy * fwd + wy * wing + dy * dorsal) * scale;
      const vz = shipP3.z + (fz * fwd + wz * wing + dz * dorsal) * scale;
      return projToScreen(project(vx, vy, vz, false));
    }

    // Build Swordfish II ASCII contrail samples behind craft
    const trailCount = boost > 0.05 ? 36 : 24;
    const trailChars = ['≡', '=', '=', '-', '-', ':', ':', '·'];
    const trailPts = [];
    for (let k = 1; k <= trailCount; k++) {
      const ta = shipAngle - k * 0.052;
      const tp = getShipOrbPos(ta);
      const pr = project(tp.x, tp.y, tp.z, false);
      trailPts.push({ p: pr, frac: 1 - k / (trailCount + 1), idx: k });
    }

    // Prepare Astral Gate ring projections (slow harmonic ripple while music plays, +-1.5%)
    const gateYaw = -spin * 0.42;
    const ringBreathAmp = 0.015 * musicBloom * waveAmp + bassPulse * waveAmp;
    const ringBreath = (ang, freqShift) => 1 + ringBreathAmp * Math.sin(waveT * 1.35 - ang - (freqShift || 0));
    const projOuterGate = outerGatePts.map((pt) => {
      const s = ringBreath(Math.atan2(pt.z, pt.x) * 3);
      return {
        ...project(pt.x * s, pt.y, pt.z * s, false, gateYaw),
        tick: pt.tick,
        cardinal: pt.cardinal
      };
    });
    const projInnerRing = innerRingPts.map((pt) => ({
      ...project(pt.x, pt.y, pt.z, false, spin * 0.24),
      tick: pt.tick
    }));
    const projBeaconTrack = beaconTrackPts.map((pt) => project(pt.x, pt.y, pt.z, false));
    const beaconPos3 = {
      x: Math.cos(beaconAngle) * 1.48,
      y: Math.sin(beaconAngle) * 0.72,
      z: Math.sin(beaconAngle) * 1.28
    };
    const beaconProj = project(beaconPos3.x, beaconPos3.y, beaconPos3.z, false);

    function drawRingsPass(frontPass) {
      const ringVis = 1 - spiralBlend * 0.88;
      if (ringVis > 0.04) {
        ctx.save();
        ctx.globalAlpha = ringVis;
        // Polar companion reconnaissance track
        projBeaconTrack.forEach((p, idx) => {
          if (idx % 2 === 1) return;
          const behind = isBehindSphere(p);
          if ((frontPass && behind) || (!frontPass && !behind)) return;
          const sp = projToScreen(p);
          ctx.fillStyle = cobalt + (frontPass ? '0.24)' : '0.10)');
          ctx.fillRect(sp.x - 0.6, sp.y - 0.6, 1.2, 1.2);
        });

        // Inner orbital telemetry track
        projInnerRing.forEach((p) => {
          const behind = isBehindSphere(p);
          if ((frontPass && behind) || (!frontPass && !behind)) return;
          const sp = projToScreen(p);
          if (p.tick) {
            ctx.fillStyle = peri + (frontPass ? '0.68)' : '0.24)');
            ctx.fillRect(sp.x - 1.1, sp.y - 1.1, 2.2, 2.2);
          } else {
            ctx.fillStyle = cobalt + (frontPass ? '0.40)' : '0.16)');
            ctx.fillRect(sp.x - 0.65, sp.y - 0.65, 1.3, 1.3);
          }
        });

        // Outer Astral Gate rings + crosshair notches
        projOuterGate.forEach((p) => {
          const behind = isBehindSphere(p);
          if ((frontPass && behind) || (!frontPass && !behind)) return;
          const sp = projToScreen(p);
          if (p.cardinal) {
            ctx.font = '8.5px "JetBrains Mono", monospace';
            ctx.fillStyle = ink + (frontPass ? '0.78)' : '0.28)');
            ctx.fillText('+', sp.x, sp.y);
          } else if (p.tick) {
            ctx.fillStyle = peri + (frontPass ? '0.72)' : '0.24)');
            ctx.fillRect(sp.x - 1.2, sp.y - 1.2, 2.4, 2.4);
          } else {
            ctx.fillStyle = peri + (frontPass ? '0.46)' : '0.16)');
            ctx.fillRect(sp.x - 0.75, sp.y - 0.75, 1.5, 1.5);
          }
        });

        // Reconnaissance Gate Satellite Beacon ◆
        const beaconBehind = isBehindSphere(beaconProj);
        if ((frontPass && !beaconBehind) || (!frontPass && beaconBehind)) {
          const bp = projToScreen(beaconProj);
          ctx.font = '9px "JetBrains Mono", monospace';
          ctx.fillStyle = peri + (frontPass ? '0.88)' : '0.32)');
          ctx.fillText('◆', bp.x, bp.y);
        }
        ctx.restore();
      }

      // Whisper-Quiet Single Fibonacci Spiral Constellation Trace (Cathedral Terra)
      if (spiralBlend > 0.04) {
        const spiralPhase = spin * 2.2;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (let arm = 0; arm < 2; arm++) {
          for (let k = 4; k < 42; k++) {
            const frac = k / 42;
            const ang = k * 0.165 - spiralPhase + arm * Math.PI;
            const breathK = ringBreath(k * 0.45, 0);
            const rad = (1.18 + frac * 0.78) * breathK;
            const syWave = Math.sin(k * 0.14 - spiralPhase * 0.5) * 0.04;
            const p = project(Math.cos(ang) * rad, syWave, Math.sin(ang) * rad, false);
            const behind = isBehindSphere(p);
            if ((frontPass && behind) || (!frontPass && !behind)) continue;
            const sp = projToScreen(p);
            const falloff = Math.max(0.10, 1 - frac * 0.88);
            const alpha = (spiralBlend * falloff * (frontPass ? 0.54 : 0.18)).toFixed(2);
            const isSpark = k % 11 === 0;
            const ch = isSpark ? '✦' : '·';
            ctx.font = `${isSpark ? 8.5 : 10}px "JetBrains Mono", monospace`;
            ctx.fillStyle = (isSpark ? emerald : (arm === 0 ? crimson : peri)) + alpha + ')';
            ctx.fillText(ch, sp.x, sp.y);
          }
        }
      }
    }

    function drawTrailPass(frontPass) {
      const fontSize = Math.max(8, Math.round(R * 0.08));
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      const spiralTrailChars = ['·', ':', '-', '·', '✦', ':', '·', '·'];
      trailPts.forEach((item) => {
        const behind = isBehindSphere(item.p);
        if ((frontPass && behind) || (!frontPass && !behind)) return;
        const sp = projToScreen(item.p);
        const charIdx = Math.min(trailChars.length - 1, Math.floor((1 - item.frac) * trailChars.length));
        const baseAlpha = frontPass ? 0.72 : 0.24;
        const alpha = (baseAlpha * Math.pow(item.frac, 1.45)).toFixed(2);
        const ch = spiralBlend > 0.5 ? spiralTrailChars[charIdx] : trailChars[charIdx];
        const col = spiralBlend > 0.5
          ? (item.frac > 0.74 ? emerald : crimson)
          : (item.frac > 0.62 ? crimson : peri);
        ctx.fillStyle = col + alpha + ')';
        ctx.fillText(ch, sp.x, sp.y);
      });
    }

    function drawSwordfish(alphaScale = 1) {
      const tip = shipVertex(1.55, 0, 0);
      const noseBase = shipVertex(0.54, 0, 0);
      const bodyL = shipVertex(0.30, -0.17, 0);
      const bodyR = shipVertex(0.30, 0.17, 0);
      const tailL = shipVertex(-0.62, -0.13, 0);
      const tailR = shipVertex(-0.62, 0.13, 0);
      const thruster = shipVertex(-0.82 - boost * 0.25 - (musicOn ? 0.08 : 0) - bassPulse * 1.8, 0, 0);

      // Swept-forward crescent gull wings (Swordfish II silhouette)
      const wRootFwdL = shipVertex(0.22, -0.14, 0);
      const wMidFwdL = shipVertex(0.42, -0.64, -0.04);
      const wTipL = shipVertex(0.06, -1.08, -0.07);
      const wTailL = shipVertex(-0.34, -0.90, -0.02);
      const wRootBackL = shipVertex(-0.38, -0.16, 0);
      const finL = shipVertex(0.02, -1.04, 0.28);

      const wRootFwdR = shipVertex(0.22, 0.14, 0);
      const wMidFwdR = shipVertex(0.42, 0.64, -0.04);
      const wTipR = shipVertex(0.06, 1.08, -0.07);
      const wTailR = shipVertex(-0.34, 0.90, -0.02);
      const wRootBackR = shipVertex(-0.38, 0.16, 0);
      const finR = shipVertex(0.02, 1.04, 0.28);

      const cockpitCenter = shipVertex(0.06, 0, 0.14);

      ctx.save();
      ctx.globalAlpha = alphaScale;

      // Engine ignition flare
      ctx.beginPath();
      ctx.moveTo(tailL.x, tailL.y);
      ctx.lineTo(thruster.x, thruster.y);
      ctx.lineTo(tailR.x, tailR.y);
      ctx.closePath();
      ctx.fillStyle = flameColor;
      ctx.fill();

      // Main crescent wings + hull
      ctx.beginPath();
      ctx.moveTo(noseBase.x, noseBase.y);
      ctx.lineTo(bodyL.x, bodyL.y);
      ctx.lineTo(wRootFwdL.x, wRootFwdL.y);
      ctx.lineTo(wMidFwdL.x, wMidFwdL.y);
      ctx.lineTo(wTipL.x, wTipL.y);
      ctx.lineTo(wTailL.x, wTailL.y);
      ctx.lineTo(wRootBackL.x, wRootBackL.y);
      ctx.lineTo(tailL.x, tailL.y);
      ctx.lineTo(tailR.x, tailR.y);
      ctx.lineTo(wRootBackR.x, wRootBackR.y);
      ctx.lineTo(wTailR.x, wTailR.y);
      ctx.lineTo(wTipR.x, wTipR.y);
      ctx.lineTo(wMidFwdR.x, wMidFwdR.y);
      ctx.lineTo(wRootFwdR.x, wRootFwdR.y);
      ctx.lineTo(bodyR.x, bodyR.y);
      ctx.closePath();
      ctx.fillStyle = crimsonBody;
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = crimsonHighlight;
      ctx.stroke();

      // Vertical wingtip air-brake stabilizers
      ctx.beginPath();
      ctx.moveTo(wTipL.x, wTipL.y);
      ctx.lineTo(finL.x, finL.y);
      ctx.moveTo(wTipR.x, wTipR.y);
      ctx.lineTo(finR.x, finR.y);
      ctx.strokeStyle = crimsonHighlight;
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Needle Monocannon Lance
      ctx.beginPath();
      ctx.moveTo(noseBase.x, noseBase.y);
      ctx.lineTo(tip.x, tip.y);
      ctx.strokeStyle = isDark ? '#f5f7fc' : '#0e1424';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Dorsal Cockpit Bubble
      ctx.beginPath();
      ctx.arc(cockpitCenter.x, cockpitCenter.y, Math.max(2.1, R * 0.022), 0, Math.PI * 2);
      ctx.fillStyle = canopyColor;
      ctx.fill();
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = crimsonHighlight;
      ctx.stroke();

      ctx.restore();
    }

    function drawGurrenSuit(alphaScale = 1) {
      if (alphaScale <= 0.02) return;

      // Miniature Architectural Silhouette of the Gurren Lagann Wing-Suit in orbital flight
      const torsoTopL = shipVertex(0.40, -0.22, 0.06);
      const torsoTopR = shipVertex(0.40, 0.22, 0.06);
      const waistL = shipVertex(-0.18, -0.14, 0);
      const waistR = shipVertex(-0.18, 0.14, 0);

      // Swept crimson Lagann Wing-Pack blades
      const wingInL = shipVertex(0.16, -0.20, 0.04);
      const wingTipL = shipVertex(-0.22, -1.04, 0.14);
      const wingBackL = shipVertex(-0.50, -0.62, 0.02);
      const wingInR = shipVertex(0.16, 0.20, 0.04);
      const wingTipR = shipVertex(-0.22, 1.04, 0.14);
      const wingBackR = shipVertex(-0.50, 0.62, 0.02);

      // Shoulder pauldrons + samurai horned helm crest + forward Core Drill lance
      const pauldronL = shipVertex(0.34, -0.44, 0.14);
      const pauldronR = shipVertex(0.34, 0.44, 0.14);
      const helmBase = shipVertex(0.56, 0, 0.12);
      const hornTipL = shipVertex(0.42, -0.28, 0.34);
      const hornTipR = shipVertex(0.42, 0.28, 0.34);

      // Sleek forward-extending helical Spiral lance / arm
      const armBase = shipVertex(0.28, 0, 0.04);
      const drillTip = shipVertex(1.42, 0, 0.04);
      const thrusterTailL = shipVertex(-0.66, -0.18, -0.02);
      const thrusterTailR = shipVertex(-0.66, 0.18, -0.02);
      const emeraldJet = shipVertex(-0.92 - boost * 0.24 - (musicOn ? 0.06 : 0) - bassPulse * 1.6, 0, -0.02);

      // Mini iconic pointed chest shades spanning torso
      const shadeTipL = shipVertex(0.26, -0.34, 0.14);
      const shadeBridge = shipVertex(0.18, 0, 0.12);
      const shadeTipR = shipVertex(0.26, 0.34, 0.14);
      const shadeBot = shipVertex(0.02, 0, 0.10);

      ctx.save();
      ctx.globalAlpha = alphaScale;

      // Quiet emerald booster plume
      ctx.beginPath();
      ctx.moveTo(thrusterTailL.x, thrusterTailL.y);
      ctx.lineTo(emeraldJet.x, emeraldJet.y);
      ctx.lineTo(thrusterTailR.x, thrusterTailR.y);
      ctx.closePath();
      ctx.fillStyle = mechCore;
      ctx.fill();

      // Crimson Jet Wing-Pack + Tucked Armor Legs
      ctx.beginPath();
      ctx.moveTo(wingInL.x, wingInL.y);
      ctx.lineTo(wingTipL.x, wingTipL.y);
      ctx.lineTo(wingBackL.x, wingBackL.y);
      ctx.lineTo(waistL.x, waistL.y);
      ctx.lineTo(thrusterTailL.x, thrusterTailL.y);
      ctx.lineTo(waistR.x, waistR.y);
      ctx.lineTo(thrusterTailR.x, thrusterTailR.y);
      ctx.lineTo(wingBackR.x, wingBackR.y);
      ctx.lineTo(wingTipR.x, wingTipR.y);
      ctx.lineTo(wingInR.x, wingInR.y);
      ctx.closePath();
      ctx.fillStyle = mechBody;
      ctx.fill();
      ctx.lineWidth = 0.85;
      ctx.strokeStyle = mechTrim;
      ctx.stroke();

      // Gunmen Core Torso & Broad Pauldrons
      ctx.beginPath();
      ctx.moveTo(pauldronL.x, pauldronL.y);
      ctx.lineTo(helmBase.x, helmBase.y);
      ctx.lineTo(pauldronR.x, pauldronR.y);
      ctx.lineTo(torsoTopR.x, torsoTopR.y);
      ctx.lineTo(waistR.x, waistR.y);
      ctx.lineTo(waistL.x, waistL.y);
      ctx.lineTo(torsoTopL.x, torsoTopL.y);
      ctx.closePath();
      ctx.fillStyle = mechArmorDark;
      ctx.fill();
      ctx.lineWidth = 0.9;
      ctx.strokeStyle = mechBody;
      ctx.stroke();

      // Signature Kamina Pointed Chest Shades across Gurren Torso
      ctx.beginPath();
      ctx.moveTo(shadeTipL.x, shadeTipL.y);
      ctx.lineTo(shadeBridge.x, shadeBridge.y);
      ctx.lineTo(shadeTipR.x, shadeTipR.y);
      ctx.lineTo(shadeBot.x, shadeBot.y);
      ctx.closePath();
      ctx.fillStyle = mechBody;
      ctx.fill();
      ctx.lineWidth = 0.75;
      ctx.strokeStyle = mechTrim;
      ctx.stroke();

      // Horned Lagann V-Crest Helm
      ctx.beginPath();
      ctx.moveTo(hornTipL.x, hornTipL.y);
      ctx.lineTo(helmBase.x, helmBase.y);
      ctx.lineTo(hornTipR.x, hornTipR.y);
      ctx.strokeStyle = mechTrim;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Slender Forward Spiral Drill Lance + Pinprick Core Spark
      ctx.beginPath();
      ctx.moveTo(armBase.x, armBase.y);
      ctx.lineTo(drillTip.x, drillTip.y);
      ctx.strokeStyle = mechTrim;
      ctx.lineWidth = 1.3;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(helmBase.x, helmBase.y, Math.max(1.5, R * (0.015 + bassPulse * 0.28)), 0, Math.PI * 2);
      ctx.fillStyle = mechCore;
      ctx.fill();

      ctx.restore();
    }

    // 2. BACK PASS (behind sphere: far rings/spiral, far trail, or far craft outside disc)
    drawRingsPass(false);
    drawTrailPass(false);
    if (shipCenterProj.z < 0 && !isBehindSphere(shipCenterProj)) {
      if (spiralBlend < 0.96) drawSwordfish(0.55 * (1 - spiralBlend));
      if (spiralBlend > 0.04) drawGurrenSuit(0.62 * spiralBlend);
    }

    // 3. Expanding Astral Gate / Spiral Ignition Pulse Ring
    if (sonarPulse >= 0) {
      const pulseR = R * (1.02 + sonarPulse * 0.92);
      const pulseAlpha = ((1 - sonarPulse) * 0.52).toFixed(2);
      ctx.save();
      ctx.beginPath();
      ctx.setLineDash([3, 5]);
      ctx.arc(cx, cy, pulseR, 0, Math.PI * 2);
      ctx.strokeStyle = (spiralBlend > 0.5 ? emerald : crimson) + pulseAlpha + ')';
      ctx.lineWidth = 1.15;
      ctx.stroke();
      ctx.restore();
    }

    // 4. Delicate Atmospheric Silhouette Arc
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.015, 0, Math.PI * 2);
    ctx.strokeStyle = (spiralBlend > 0.5 ? crimson : peri) + (isDark ? '0.20)' : '0.24)');
    ctx.lineWidth = 1;
    ctx.stroke();

    // 5. RAYCASTED 3D ROTATING ASCII PLANET MATRIX ("Cathedral Terra" reveals Gurren Suit inside the Moon!)
    const stepX = Math.max(6.8, R * 0.072);
    const stepY = Math.max(8.8, R * 0.094);
    const fontPx = Math.max(8, Math.round(R * 0.088));
    ctx.font = `500 ${fontPx}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const lxLight = 0.62, lyLight = -0.46, lzLight = 0.63;
    const cols = Math.floor((R * 2) / stepX);
    const rows = Math.floor((R * 2) / stepY);

    for (let row = -rows / 2; row <= rows / 2; row++) {
      const gy = cy + row * stepY;
      const ny = (gy - cy) / R;
      if (Math.abs(ny) >= 0.96) continue;
      for (let col = -cols / 2; col <= cols / 2; col++) {
        const gx = cx + col * stepX;
        const nx = (gx - cx) / R;
        const r2 = nx * nx + ny * ny;
        if (r2 > 0.90) continue;

        const nz = Math.sqrt(1 - r2);
        const pLocal = invProjectNormal(nx, ny, nz);

        // Planetary bands + continental craters + equatorial Astral Gate meridian
        const bands = Math.sin(pLocal.y * 10.2 + Math.sin(pLocal.x * 3.6 + pLocal.z * 2.4) * 0.62) * 0.25;
        const continents =
          Math.sin(pLocal.x * 3.8 + pLocal.z * 2.5) * Math.cos(pLocal.y * 3.1 - pLocal.x * 1.4) * 0.34 +
          0.18 * Math.sin(pLocal.z * 6.6 - pLocal.y * 3.2);
        const gateEquator = Math.exp(-Math.pow(pLocal.y * 16, 2)) * 0.14;

        // Cathedral Terra Secret: Gurren Lagann Suit Armor & Kamina Shades hidden on front hemisphere (pLocal.z > 0.18)
        const absAx = Math.abs(pLocal.x);
        const isFrontFace = pLocal.z > 0.16;
        const wingSweep = -0.02 - absAx * 0.32;
        const halfShadesH = absAx < 0.64 ? Math.max(0, (1 - absAx / 0.66) * 0.13) : 0;
        const inChestShades = isFrontFace && absAx < 0.62 && Math.abs(pLocal.y - wingSweep) < halfShadesH;
        const inEyeSlit = isFrontFace && absAx > 0.14 && absAx < 0.29 && Math.abs(pLocal.y - (wingSweep - 0.14)) < 0.048;
        const inVCrest = isFrontFace && pLocal.y < -0.22 && pLocal.y > -0.62 && Math.abs(absAx - (-pLocal.y - 0.18) * 1.15) < 0.075;
        const inArmorCollar = isFrontFace && pLocal.y > 0.16 && pLocal.y < 0.56 && Math.abs(absAx - (0.58 - pLocal.y) * 0.92) < 0.07;

        const suitMask = spiralBlend > 0.25 && (inChestShades || inVCrest || inArmorCollar);
        const suitMod = suitMask ? 0.22 * spiralBlend : 0;

        const diff = nx * lxLight + ny * lyLight + nz * lzLight;
        const rim = Math.pow(1 - nz, 2.55) * 0.44;
        const lum = Math.max(0.04, Math.min(1, diff * 0.68 + 0.23 + (bands + continents) * 0.34 + gateEquator + suitMod + rim));

        const rampIdx = Math.min(ASCII_RAMP.length - 1, Math.floor(lum * ASCII_RAMP.length));
        let ch = ASCII_RAMP[rampIdx];

        let colorPrefix;
        let alpha;
        if (spiralBlend > 0.35 && inEyeSlit) {
          colorPrefix = emerald;
          ch = '✦';
          alpha = 0.88 * spiralBlend;
        } else if (spiralBlend > 0.35 && inChestShades) {
          colorPrefix = crimson;
          alpha = (0.70 + lum * 0.22) * spiralBlend;
        } else if (spiralBlend > 0.35 && (inVCrest || inArmorCollar)) {
          colorPrefix = crimson;
          alpha = (0.48 + lum * 0.30) * spiralBlend;
        } else if (lum > 0.76) {
          colorPrefix = ink;
          alpha = 0.76 + (lum - 0.76) * 0.92;
        } else if (lum > 0.44) {
          colorPrefix = peri;
          alpha = 0.46 + (lum - 0.44) * 1.1;
        } else {
          colorPrefix = cobalt;
          alpha = 0.22 + lum * 0.64;
        }

        ctx.fillStyle = colorPrefix + Math.min(0.98, alpha).toFixed(2) + ')';
        ctx.fillText(ch, gx, gy);
      }
    }

    // 6. FRONT PASS (foreground rings/spiral, ASCII ion contrail, Swordfish II / Gurren Suit)
    drawRingsPass(true);
    drawTrailPass(true);
    if (shipCenterProj.z >= 0) {
      if (spiralBlend < 0.96) drawSwordfish(1.0 * (1 - spiralBlend));
      if (spiralBlend > 0.04) drawGurrenSuit(1.0 * spiralBlend);
    }

    // 7. Interactive Target Lock Reticle around Craft when hovered / boosted
    const shipScreen = projToScreen(shipCenterProj);
    if ((isHoveringSphere || boost > 0.15) && !isBehindSphere(shipCenterProj)) {
      const boxR = Math.max(15, R * 0.155);
      const bLen = 5;
      ctx.save();
      ctx.strokeStyle = crimson + (isHoveringSphere ? '0.78)' : '0.45)');
      ctx.lineWidth = 1;
      ctx.beginPath();
      // Top-left
      ctx.moveTo(shipScreen.x - boxR, shipScreen.y - boxR + bLen);
      ctx.lineTo(shipScreen.x - boxR, shipScreen.y - boxR);
      ctx.lineTo(shipScreen.x - boxR + bLen, shipScreen.y - boxR);
      // Top-right
      ctx.moveTo(shipScreen.x + boxR - bLen, shipScreen.y - boxR);
      ctx.lineTo(shipScreen.x + boxR, shipScreen.y - boxR);
      ctx.lineTo(shipScreen.x + boxR, shipScreen.y - boxR + bLen);
      // Bottom-left
      ctx.moveTo(shipScreen.x - boxR, shipScreen.y + boxR - bLen);
      ctx.lineTo(shipScreen.x - boxR, shipScreen.y + boxR);
      ctx.lineTo(shipScreen.x - boxR + bLen, shipScreen.y + boxR);
      // Bottom-right
      ctx.moveTo(shipScreen.x + boxR - bLen, shipScreen.y + boxR);
      ctx.lineTo(shipScreen.x + boxR, shipScreen.y + boxR);
      ctx.lineTo(shipScreen.x + boxR, shipScreen.y + boxR - bLen);
      ctx.stroke();
      ctx.restore();
    }

    // 8. Whisper-Quiet Cowboy Bebop / Gurren Lagann Micro-Telemetry Readout
    if (width >= 300) {
      const hudY = Math.min(height - 12, cy + R * 1.54);
      ctx.font = '9.5px "JetBrains Mono", monospace';
      const inSpiral = spiralBlend > 0.5;
      const activeQuotes = inSpiral ? spiralQuotes : bebopQuotes;
      const activeIdle = inSpiral ? 'LAGANN · CATHEDRAL TERRA' : 'SWORDFISH II · ASTRAL GATE 07';
      ctx.fillStyle = (isHoveringSphere || boost > 0.1)
        ? crimson + '0.88)'
        : (inSpiral ? crimson : peri) + (isDark ? '0.62)' : '0.68)');
      const hudText = (isHoveringSphere || boost > 0.1)
        ? activeQuotes[quoteIndex % activeQuotes.length]
        : activeIdle;
      ctx.fillText(hudText, cx, hudY);
    }

    celestialRaf = requestAnimationFrame(render);
  }

  render();
};

// ─── Global Music Visual State (driven by Wall of Fame iPod Classic) ───
window.setMusicVisualState = function (isPlaying) {
  musicOn = Boolean(isPlaying);
  if (typeof updateDynamicFavicon === 'function') {
    updateDynamicFavicon();
  }
  updateMusicBadge();
};

// ─── Live Top-Chrome DJ Micro-Badge ───
let musicBadgeEl = null;

function ensureMusicBadge() {
  if (musicBadgeEl && document.body.contains(musicBadgeEl)) return musicBadgeEl;
  const controls = document.querySelector('.header-controls');
  if (!controls) return null;
  let badge = document.getElementById('ipodMiniBadge');
  if (!badge) {
    badge = document.createElement('button');
    badge.type = 'button';
    badge.id = 'ipodMiniBadge';
    badge.className = 'ipod-mini-badge';
    badge.setAttribute('aria-label', 'Toggle iPod audio');
    badge.title = 'Toggle iPod audio';
    badge.innerHTML = '<span class="ipod-mini-eq" aria-hidden="true"><i></i><i></i><i></i></span><span class="ipod-mini-badge-title"></span>';
    badge.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (typeof window.toggleIpodAudio === 'function') window.toggleIpodAudio();
    });
    const anchor = document.getElementById('themeSwitchBtn');
    if (anchor && anchor.parentElement === controls) {
      controls.insertBefore(badge, anchor.nextSibling);
    } else {
      controls.appendChild(badge);
    }
  }
  musicBadgeEl = badge;
  return badge;
}

function updateMusicBadge() {
  const badge = ensureMusicBadge();
  if (!badge) return;
  const energy = typeof window.getIpodAudioEnergy === 'function'
    ? window.getIpodAudioEnergy()
    : { active: false, title: '', artist: '' };
  const playing = Boolean(musicOn || energy.active);
  const title = (energy.title || 'now playing').trim();
  const titleEl = badge.querySelector('.ipod-mini-badge-title');
  if (titleEl && titleEl.textContent !== title) titleEl.textContent = title;
  const label = `Toggle iPod audio - ${title}`;
  if (badge.getAttribute('aria-label') !== label) badge.setAttribute('aria-label', label);
  if (badge.title !== label) badge.title = label;
  badge.classList.toggle('is-visible', playing);
  badge.setAttribute('aria-hidden', playing ? 'false' : 'true');
  if (playing) badge.removeAttribute('tabindex');
  else badge.setAttribute('tabindex', '-1');
}

window.initMusicBadge = function () {
  ensureMusicBadge();
  updateMusicBadge();
};

// ─── PJAX Router (Seamless Continuous Music + File Tabs) ───
function updateActiveTab(url) {
  let pathname = '';
  try {
    pathname = new URL(url, window.location.origin).pathname;
  } catch (e) {
    pathname = url;
  }
  const file = pathname.split('/').pop() || 'index.html';

  let activeSection = 'space';
  if (file.includes('experience')) activeSection = 'experience';
  else if (file.includes('projects')) activeSection = 'projects';
  else if (
    file.includes('article') ||
    file.includes('poetry') ||
    file.includes('books') ||
    file.includes('drinks') ||
    file.includes('taste') ||
    file.includes('log') ||
    file.includes('reminders') ||
    file.includes('resume')
  ) {
    activeSection = 'garden';
  }

  document.querySelectorAll('.file-tab').forEach((tab) => {
    tab.classList.toggle('file-tab--active', tab.dataset.section === activeSection);
  });
}

const pjaxHtmlCache = new Map();
const pjaxInflight = new Map();
let pjaxController = null;
let pjaxSeq = 0;

function getCacheKey(url) {
  try {
    const u = new URL(url, window.location.href);
    return u.pathname + u.search;
  } catch (e) {
    return String(url || '');
  }
}

function prefetchPage(url) {
  if (window.location.protocol === 'file:') return;
  let resolved;
  try {
    resolved = new URL(url, window.location.href);
  } catch (e) {
    return;
  }
  if (resolved.origin !== window.location.origin) return;
  if (/\.pdf$/i.test(resolved.pathname)) return;
  const key = resolved.pathname + resolved.search;
  if (pjaxHtmlCache.has(key) || pjaxInflight.has(key)) return;
  if (pjaxInflight.size >= 3) return;
  const p = fetch(resolved.href, { credentials: 'same-origin' })
    .then((res) => (res.ok ? res.text() : ''))
    .then((text) => {
      if (text) {
        if (pjaxHtmlCache.size >= 24) {
          const oldest = pjaxHtmlCache.keys().next().value;
          if (oldest !== undefined) pjaxHtmlCache.delete(oldest);
        }
        pjaxHtmlCache.set(key, text);
      }
      return text;
    })
    .catch(() => '')
    .finally(() => {
      pjaxInflight.delete(key);
    });
  pjaxInflight.set(key, p);
}

async function fetchPageHtml(url, signal) {
  const key = getCacheKey(url);
  if (pjaxHtmlCache.has(key)) {
    return pjaxHtmlCache.get(key);
  }
  if (pjaxInflight.has(key)) {
    const existing = await pjaxInflight.get(key);
    if (signal && signal.aborted) {
      const err = new DOMException('Aborted', 'AbortError');
      throw err;
    }
    if (existing) return existing;
  }
  const response = await fetch(url, { signal, credentials: 'same-origin' });
  if (!response.ok) throw new Error('HTTP ' + response.status);
  const htmlText = await response.text();
  if (htmlText) pjaxHtmlCache.set(key, htmlText);
  return htmlText;
}

async function loadPage(url) {
  pjaxSeq += 1;
  const mySeq = pjaxSeq;
  if (pjaxController) pjaxController.abort();
  const controller = new AbortController();
  pjaxController = controller;

  try {
    const htmlText = await fetchPageHtml(url, controller.signal);
    if (controller.signal.aborted || mySeq !== pjaxSeq) return;

    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlText, 'text/html');

    const newMain = doc.querySelector('main');
    const currentMain = document.querySelector('main');

    if (celestialRaf) {
      cancelAnimationFrame(celestialRaf);
      celestialRaf = null;
    }
    if (celestialCleanup) {
      celestialCleanup();
      celestialCleanup = null;
    }
    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }
    if (blrClockTimer) {
      clearInterval(blrClockTimer);
      blrClockTimer = null;
    }

    if (currentMain) {
      const playingVideo = currentMain.querySelector('video');
      if (playingVideo && !playingVideo.paused) playingVideo.pause();
    }
    const portaledPopover = document.querySelector('body > #wall-popover');
    if (portaledPopover) portaledPopover.remove();
    const wallBackdrop = document.getElementById('wallBackdrop');
    if (wallBackdrop) wallBackdrop.classList.remove('open');

    let targetHash = '';
    try {
      targetHash = new URL(url, window.location.href).hash || '';
    } catch (e) {}

    if (!targetHash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    if (newMain && currentMain) {
      currentMain.innerHTML = newMain.innerHTML;
    }

    document.title = doc.title;
    updateActiveTab(url);

    // Keep window.location in sync with the loaded URL (and its query string)
    // before initPageData reads URLSearchParams (for example article.html?issue=123).
    try {
      const resolvedUrl = new URL(url, window.location.href).href;
      if (window.location.href !== resolvedUrl) {
        window.history.replaceState({ url: resolvedUrl }, '', resolvedUrl);
      }
    } catch (e) {}

    if (window.initPageData) window.initPageData();
    if (window.initCelestialCanvas) window.initCelestialCanvas();
    if (window.initScrollReveals) window.initScrollReveals();
    if (window.initHeroMeta) window.initHeroMeta();
    if (window.initArchiveFilm) window.initArchiveFilm();
    if (window.initMusicBadge) window.initMusicBadge();
    if (window.syncScrollLock) window.syncScrollLock();

    if (targetHash) {
      const targetEl = document.getElementById(targetHash.slice(1));
      if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    updateScrollProgress();

    if (window.__pendingJobsClip) {
      window.__pendingJobsClip = false;
      const clipCard = document.getElementById('jobsClipCard');
      const clipVideo = document.getElementById('jobsArchiveVideo');
      if (clipCard && clipVideo) {
        clipCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        clipVideo.play().catch(() => {});
      }
    }
  } catch (error) {
    if (error && error.name === 'AbortError') return;
    if (mySeq !== pjaxSeq) return;
    window.location.href = url;
  } finally {
    if (pjaxController === controller) pjaxController = null;
  }
}

function navigateTo(url) {
  if (window.location.protocol === 'file:') {
    window.location.href = url;
    return;
  }
  const resolved = new URL(url, window.location.href).href;
  if (resolved === window.location.href) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  updateActiveTab(resolved);
  try {
    window.history.pushState({ url: resolved }, '', resolved);
    loadPage(resolved);
  } catch (e) {
    window.location.href = resolved;
  }
}

const onIntentPrefetch = (e) => {
  const link = e.target && e.target.closest ? e.target.closest('a') : null;
  if (!link) return;
  const href = link.getAttribute('href') || '';
  if (
    link.hostname === window.location.hostname &&
    !href.startsWith('#') &&
    !href.startsWith('mailto:') &&
    link.target !== '_blank'
  ) {
    prefetchPage(link.href);
  }
};
document.body.addEventListener('pointerenter', onIntentPrefetch, { capture: true, passive: true });
document.body.addEventListener('touchstart', onIntentPrefetch, { capture: true, passive: true });
document.body.addEventListener('focusin', onIntentPrefetch, { passive: true });

if (window.location.protocol !== 'file:') {
  const warmPrimaryTabs = () => {
    document.querySelectorAll('.file-tab').forEach((tab) => {
      if (tab.href) prefetchPage(tab.href);
    });
  };
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(warmPrimaryTabs, { timeout: 1500 });
  } else {
    setTimeout(warmPrimaryTabs, 900);
  }
}

document.body.addEventListener('click', (e) => {
  const link = e.target.closest('a');
  if (!link) return;
  const href = link.getAttribute('href') || '';
  if (
    link.hostname === window.location.hostname &&
    !href.startsWith('#') &&
    !href.startsWith('mailto:') &&
    link.target !== '_blank' &&
    window.location.protocol !== 'file:'
  ) {
    e.preventDefault();
    navigateTo(link.href);
  }
});

window.addEventListener('popstate', (e) => {
  if (e.state && e.state.url) {
    loadPage(e.state.url);
  } else {
    loadPage(window.location.href);
  }
});

try {
  window.history.replaceState({ url: window.location.href }, '', window.location.href);
} catch (e) {}

updateActiveTab(window.location.href);

// ─── Cmd+K Command Palette ───
(function initCmdK() {
  const backdrop = document.createElement('div');
  backdrop.className = 'cmdk-backdrop';
  backdrop.id = 'cmdkBackdrop';
  backdrop.innerHTML = `
    <div class="cmdk-modal" role="dialog" aria-label="Quick navigation">
      <input type="text" class="cmdk-input" id="cmdkInput" placeholder="jump to page, toggle theme, control music..." autocomplete="off" />
      <div class="cmdk-list" id="cmdkList"></div>
    </div>`;
  document.body.appendChild(backdrop);

  const input = document.getElementById('cmdkInput');
  const list = document.getElementById('cmdkList');
  let selectedIdx = 0;

  const commands = [
    { label: '.my SPACE (Home & Wall of Fame)', hint: 'index.html', run: () => navigateTo('index.html') },
    { label: '.my EXPERIENCE (Timeline)', hint: 'experience.html', run: () => navigateTo('experience.html') },
    { label: '.my PROJECTS (4 Shipped)', hint: 'projects.html', run: () => navigateTo('projects.html') },
    { label: '.my GARDEN - Articles', hint: 'articles.html', run: () => navigateTo('articles.html') },
    { label: '.my GARDEN - Poetry', hint: 'poetry.html', run: () => navigateTo('poetry.html') },
    { label: '.my GARDEN - /books (Bookshelf)', hint: 'books.html', run: () => navigateTo('books.html') },
    { label: '.my GARDEN - /drinks (Bar & Nightshift)', hint: 'drinks.html', run: () => navigateTo('drinks.html') },
    { label: '.my GARDEN - /taste (Drawings & Taste)', hint: 'taste.html', run: () => navigateTo('taste.html') },
    { label: '.my GARDEN - /log', hint: 'log.html', run: () => navigateTo('log.html') },
    { label: '.my GARDEN - /reminders', hint: 'reminders.html', run: () => navigateTo('reminders.html') },
    { label: 'Open Resume / CV (PDF)', hint: 'pdf', run: () => window.open('Himanshu_Resume_Product.pdf?v=63', '_blank', 'noopener') },
    { label: 'Toggle Dark / Light Theme', hint: 'theme', run: () => toggleTheme() },
    { label: 'Ignite Core Drill (Spiral Galaxy Mode)', hint: 'gurren lagann', run: () => typeof window.toggleSpiralMode === 'function' && window.toggleSpiralMode() },
    { label: 'Play / Pause iPod Classic', hint: 'audio', run: () => typeof window.toggleIpodAudio === 'function' && window.toggleIpodAudio() },
    { label: 'Next Track (iPod Classic)', hint: 'audio', run: () => typeof window.stepIpodAudio === 'function' && window.stepIpodAudio(1) },
    {
      label: 'Watch Steve Jobs "Just Ask" Clip (1994)',
      hint: 'video',
      run: () => {
        const card = document.getElementById('jobsClipCard');
        const video = document.getElementById('jobsArchiveVideo');
        if (card && video) {
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          video.play().catch(() => {});
        } else {
          window.__pendingJobsClip = true;
          navigateTo('index.html#jobsClipCard');
        }
      }
    },
    {
      label: 'Toggle Fullscreen',
      hint: 'view',
      run: () => {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
        else document.exitFullscreen().catch(() => {});
      }
    }
  ];

  function renderList(filter = '') {
    const q = filter.trim().toLowerCase();
    const filtered = commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
    );
    selectedIdx = Math.min(selectedIdx, Math.max(0, filtered.length - 1));
    list.innerHTML = filtered
      .map(
        (c, i) => `
      <button type="button" class="cmdk-item ${i === selectedIdx ? 'selected' : ''}" data-idx="${i}">
        <span>${c.label}</span>
        <span class="cmdk-hint">${c.hint}</span>
      </button>`
      )
      .join('');

    list.querySelectorAll('.cmdk-item').forEach((btn, i) => {
      btn.addEventListener('click', () => {
        closeCmdK();
        filtered[i].run();
      });
    });
    return filtered;
  }

  let currentFiltered = renderList();

  function openCmdK() {
    backdrop.classList.add('open');
    input.value = '';
    selectedIdx = 0;
    currentFiltered = renderList();
    if (window.syncScrollLock) window.syncScrollLock();
    setTimeout(() => input.focus(), 20);
  }

  function closeCmdK() {
    backdrop.classList.remove('open');
    if (window.syncScrollLock) window.syncScrollLock();
  }

  input.addEventListener('input', () => {
    selectedIdx = 0;
    currentFiltered = renderList(input.value);
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectedIdx = (selectedIdx + 1) % Math.max(1, currentFiltered.length);
      currentFiltered = renderList(input.value);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedIdx = (selectedIdx - 1 + currentFiltered.length) % Math.max(1, currentFiltered.length);
      currentFiltered = renderList(input.value);
    } else if (e.key === 'Enter' && currentFiltered[selectedIdx]) {
      e.preventDefault();
      const action = currentFiltered[selectedIdx];
      closeCmdK();
      action.run();
    } else if (e.key === 'Escape') {
      closeCmdK();
    }
  });

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeCmdK();
  });

  document.addEventListener('keydown', (e) => {
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    const isTyping = tag === 'INPUT' || tag === 'TEXTAREA';
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      backdrop.classList.contains('open') ? closeCmdK() : openCmdK();
    } else if (e.key === '/' && !isTyping && !backdrop.classList.contains('open')) {
      e.preventDefault();
      openCmdK();
    } else if (e.key === 'Escape' && backdrop.classList.contains('open')) {
      closeCmdK();
    }
  });

  const trigger = document.getElementById('cmdkTrigger');
  if (trigger) trigger.addEventListener('click', openCmdK);
})();

// ─── Secret Keyboard Words & Whisper Toast ───
(function initSecretWords() {
  let buffer = '';
  let toastEl = null;
  let toastTimer = null;

  const ensureToast = () => {
    if (toastEl && document.body.contains(toastEl)) return toastEl;
    toastEl = document.createElement('div');
    toastEl.className = 'secret-toast';
    toastEl.id = 'secretToast';
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastEl);
    return toastEl;
  };

  const showToast = (text) => {
    const el = ensureToast();
    el.textContent = text;
    el.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('is-visible');
      toastTimer = null;
    }, 2600);
  };

  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key.length !== 1) return;
    const active = document.activeElement;
    const tag = (active && active.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || (active && active.isContentEditable)) return;
    const cmdk = document.getElementById('cmdkBackdrop');
    if (cmdk && cmdk.classList.contains('open')) return;
    const ch = e.key.toLowerCase();
    if (ch < 'a' || ch > 'z') return;
    buffer = (buffer + ch).slice(-12);
    if (buffer.endsWith('pierce')) {
      buffer = '';
      if (typeof window.toggleSpiralMode === 'function') window.toggleSpiralMode(true);
      showToast('my drill is the drill that creates the heavens.');
    } else if (buffer.endsWith('jam')) {
      buffer = '';
      if (typeof window.toggleSpiralMode === 'function') window.toggleSpiralMode(false);
      showToast("3, 2, 1, let's jam.");
    }
  });
})();

// ─── Top Scroll Progress Thread & Scroll Reveals ───
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
progressBar.id = 'scrollProgress';
document.body.appendChild(progressBar);

function updateScrollProgress() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
  progressBar.style.width = pct.toFixed(2) + '%';
}

window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', updateScrollProgress, { passive: true });

let revealObserver = null;

window.initScrollReveals = function () {
  if (revealObserver) {
    revealObserver.disconnect();
    revealObserver = null;
  }

  const targets = document.querySelectorAll(
    '.manifest-block, .wall-section, .wall-card, .exp-row, .project-card, .qs-map-row, .post-entry, .site-footer'
  );
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const vh = window.innerHeight || 900;
  targets.forEach((el, idx) => {
    const rect = el.getBoundingClientRect();
    el.classList.add('reveal');
    if (rect.top < vh * 0.96) {
      el.classList.add('is-visible');
    } else {
      el.style.transitionDelay = Math.min((idx % 5) * 45, 180) + 'ms';
    }
  });

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
  );

  targets.forEach((el) => {
    if (!el.classList.contains('is-visible')) {
      revealObserver.observe(el);
    }
  });
};

// ─── Hero Live Bengaluru Clock & Discipline Switcher ───
let blrClockTimer = null;

window.initHeroMeta = function () {
  const clockEl = document.getElementById('blrClock');
  if (blrClockTimer) {
    clearInterval(blrClockTimer);
    blrClockTimer = null;
  }

  if (clockEl) {
    const shiftForHour = (hour) => {
      if (hour >= 6 && hour <= 17) return 'GTM Engineer';
      if (hour >= 18 && hour <= 20) return 'dusk shift';
      return 'after hours';
    };
    let lastClockKey = '';
    const updateClock = () => {
      try {
        const now = new Date();
        const parts = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hourCycle: 'h23'
        }).formatToParts(now);
        let hour = 0;
        let minute = '00';
        parts.forEach((part) => {
          if (part.type === 'hour') hour = Number(part.value) % 24;
          if (part.type === 'minute') minute = part.value;
        });
        const shift = shiftForHour(hour);
        const key = `${hour}:${minute}:${shift}`;
        if (key === lastClockKey && clockEl.firstChild) return;
        lastClockKey = key;
        const timeText = `BLR · ${String(hour).padStart(2, '0')}:${minute} IST · `;
        let shiftEl = clockEl.querySelector('.hero-shift-label');
        if (!shiftEl) {
          clockEl.textContent = timeText;
          shiftEl = document.createElement('span');
          shiftEl.className = 'hero-shift-label';
          clockEl.appendChild(shiftEl);
        }
        shiftEl.textContent = shift;
        clockEl.title = `Bengaluru local time - ${shift}`;
      } catch (e) {
        clockEl.textContent = 'BLR · IST';
      }
    };
    updateClock();
    blrClockTimer = setInterval(updateClock, 30000);
  }

  const visitorEl = document.getElementById('visitorCount');
  if (visitorEl) {
    const formatVisits = (val) => `VISITS · ${String(val).padStart(4, '0')}`;
    const cachedSession = sessionStorage.getItem('hc_visited_v1');
    const cachedLast = localStorage.getItem('hc_last_visits');
    if (cachedSession) {
      visitorEl.textContent = formatVisits(cachedSession);
    } else if (cachedLast) {
      visitorEl.textContent = formatVisits(cachedLast);
    }

    const endpoint = cachedSession
      ? 'https://abacus.jasoncameron.dev/get/himanshucosmos-portfolio/visits'
      : 'https://abacus.jasoncameron.dev/hit/himanshucosmos-portfolio/visits';

    fetch(endpoint)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.value === 'number') {
          sessionStorage.setItem('hc_visited_v1', String(data.value));
          localStorage.setItem('hc_last_visits', String(data.value));
          const target = document.getElementById('visitorCount');
          if (target) target.textContent = formatVisits(data.value);
        }
      })
      .catch(() => {});
  }

  const chips = document.querySelectorAll('.role-chip');
  const insight = document.getElementById('roleInsight');
  if (chips.length && insight) {
    chips.forEach((chip) => {
      const activateChip = () => {
        chips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        insight.textContent = chip.getAttribute('data-insight') || '';
      };
      chip.addEventListener('mouseenter', activateChip);
      chip.addEventListener('click', activateChip);
    });
  }
};

// ─── Archival Film Note (Steve Jobs, "Just Ask", 1994) ───
window.initArchiveFilm = function () {
  const video = document.getElementById('jobsArchiveVideo');
  const trigger = document.getElementById('jobsClipJump');
  const card = document.getElementById('jobsClipCard');
  if (!video || !card) return;

  if (!video.dataset.audioWired) {
    video.dataset.audioWired = '1';
    video.addEventListener('play', () => {
      if (typeof window.pauseIpodAudio === 'function') window.pauseIpodAudio();
      const ipodAudio = document.getElementById('ipodAudio');
      if (ipodAudio && !ipodAudio.paused) ipodAudio.pause();
      const dockAudio = document.getElementById('audio') || document.querySelector('audio:not(#ipodAudio)');
      if (dockAudio && !dockAudio.paused) dockAudio.pause();
    });
  }

  if (trigger && !trigger.dataset.clipWired) {
    trigger.dataset.clipWired = '1';
    trigger.addEventListener('click', () => {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      video.play().catch(() => {});
    });
  }
};

// ─── Creative Trailing Starlight Cursor & Click Sparkles ───
(function initCreativeCursor() {
  if (!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;

  const halo = document.createElement('div');
  halo.className = 'cursor-halo';
  const tag = document.createElement('div');
  tag.className = 'cursor-tag';
  document.body.appendChild(halo);
  document.body.appendChild(tag);

  let mx = -100;
  let my = -100;
  let hx = -100;
  let hy = -100;
  let active = false;

  function resolveHint(el) {
    if (!el) return '';
    if (el.closest('#themeToggle')) return 'CYCLE PFP';
    if (el.closest('#themeSwitchBtn')) return 'THEME';
    if (el.closest('#ipodMiniBadge')) return 'iPOD ♪';
    if (el.closest('#cmdkTrigger')) return 'JUMP';
    if (el.closest('[data-wall-id="ipod-classic"]') || el.closest('.ipod-pop-row') || el.closest('.ipod-wheel-btn') || el.closest('.ipod-wheel-center')) return 'iPOD ♪';
    if (el.closest('.wall-card')) return 'INSPECT ✦';
    if (el.closest('.book3d.is-open')) return 'READ ✦';
    if (el.closest('.book3d')) return 'FLIP';
    if (el.closest('.role-chip')) return 'PEEK';
    if (el.closest('.file-tab')) return 'OPEN';
    const anchor = el.closest('a');
    if (anchor && anchor.target === '_blank') return 'OPEN ↗';
    if (el.closest('button, a, [role="button"]')) return '';
    return null;
  }

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    if (!active) {
      active = true;
      hx = mx;
      hy = my;
      halo.classList.add('active');
    }

    const hint = resolveHint(e.target);
    if (hint === null) {
      halo.classList.remove('hovering');
      tag.classList.remove('visible');
    } else {
      halo.classList.add('hovering');
      if (hint) {
        tag.textContent = hint;
        tag.classList.add('visible');
      } else {
        tag.classList.remove('visible');
      }
    }
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    active = false;
    halo.classList.remove('active', 'hovering');
    tag.classList.remove('visible');
  });

  window.addEventListener('mousedown', (e) => {
    const vectors = [
      [-18, -20],
      [20, -16],
      [-16, 18],
      [22, 18]
    ];
    vectors.forEach(([vx, vy]) => {
      const spark = document.createElement('span');
      spark.className = 'cursor-spark';
      spark.textContent = '✦';
      spark.style.left = e.clientX + 'px';
      spark.style.top = e.clientY + 'px';
      spark.style.setProperty('--sx', vx + 'px');
      spark.style.setProperty('--sy', vy + 'px');
      document.body.appendChild(spark);
      setTimeout(() => spark.remove(), 480);
    });
  });

  function tick() {
    hx += (mx - hx) * 0.2;
    hy += (my - hy) * 0.2;
    const size = halo.classList.contains('hovering') ? 21 : 14;
    halo.style.transform = `translate3d(${hx - size}px, ${hy - size}px, 0)`;
    tag.style.transform = `translate3d(${mx + 18}px, ${my + 18}px, 0)`;
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

document.addEventListener('DOMContentLoaded', () => {
  if (window.initCelestialCanvas) window.initCelestialCanvas();
  if (window.initScrollReveals) window.initScrollReveals();
  if (window.initHeroMeta) window.initHeroMeta();
  if (window.initArchiveFilm) window.initArchiveFilm();
  if (window.initMusicBadge) window.initMusicBadge();
  updateScrollProgress();
});
