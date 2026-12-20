/**
 * Sangharsha Dhital - Complete Modern Portfolio Script (Zero Dependencies)
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Navbar & Scroll-Up Button
  const navbar = document.getElementById('navbar');
  const scrollUpBtn = document.getElementById('scrollUpBtn');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    navbar?.classList.toggle('sticky', scrollY > 20);
    scrollUpBtn?.classList.toggle('show', scrollY > 500);
  }, { passive: true });

  scrollUpBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 2. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navMenu = document.getElementById('navMenu');

  function closeMobileMenu() {
    navMenu?.classList.remove('active');
    const icon = mobileMenuBtn?.querySelector('i');
    if (icon) {
      icon.classList.remove('fa-xmark');
      icon.classList.add('fa-bars');
    }
  }

  mobileMenuBtn?.addEventListener('click', () => {
    const isOpen = navMenu?.classList.toggle('active');
    const icon = mobileMenuBtn.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-xmark', isOpen);
      icon.classList.toggle('fa-bars', !isOpen);
    }
  });

  document.querySelectorAll('#navMenu a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  // 3. Typing Text Animation
  function createTypewriter(selector, strings, options = {}) {
    const el = document.querySelector(selector);
    if (!el || !strings?.length) return;
    const typeSpeed = options.typeSpeed || 100;
    const backSpeed = options.backSpeed || 55;
    const pauseTime = options.pauseTime || 1800;
    let stringIndex = 0, charIndex = 0, isDeleting = false;

    function step() {
      const current = strings[stringIndex];
      if (!isDeleting) {
        el.textContent = current.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
          isDeleting = true;
          setTimeout(step, pauseTime);
          return;
        }
        setTimeout(step, typeSpeed);
      } else {
        el.textContent = current.substring(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          isDeleting = false;
          stringIndex = (stringIndex + 1) % strings.length;
          setTimeout(step, 300);
          return;
        }
        setTimeout(step, backSpeed);
      }
    }
    step();
  }

  createTypewriter('.typing', [
    'Software Developer',
    'Java & Spring Boot Engineer',
    'React & TypeScript Builder',
    'Creative Technologist'
  ]);

  // 4. Skills Filter Tabs & Progress Bars
  const progressLines = document.querySelectorAll('.progress-line');
  const skillTabs = document.querySelectorAll('.skill-tab');
  const skillItems = document.querySelectorAll('.skill-item');

  function animateProgressBar(line) {
    const level = line.getAttribute('data-level');
    const bar = line.querySelector('.progress-bar');
    if (bar && level) {
      bar.style.width = '0%';
      requestAnimationFrame(() => {
        setTimeout(() => { bar.style.width = `${level}%`; }, 60);
      });
    }
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateProgressBar(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });
    progressLines.forEach((line) => observer.observe(line));
  } else {
    progressLines.forEach(animateProgressBar);
  }

  skillTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const category = tab.getAttribute('data-category');
      skillTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      skillItems.forEach((item) => {
        const match = category === 'all' || item.getAttribute('data-category') === category;
        item.classList.toggle('hidden', !match);
        if (match) {
          const line = item.querySelector('.progress-line');
          if (line) animateProgressBar(line);
        }
      });
    });
  });

  // 5. 6 Curated Bulb Themes (Retro Teal & Gold Default)
  const THEMES = [
    { id: 'contrast-miami',  label: 'Retro Teal & Gold (Default)', isLight: false, particles: ['#ffd43b', '#ff4d94', '#8b5cf6', '#ffffff'] },
    { id: 'light-crimson',   label: 'Crimson Light',               isLight: true,  particles: ['#e11d48', '#f43f5e', '#fb7185'] },
    { id: 'dark-crimson',    label: 'Crimson Dark',                isLight: false, particles: ['#e11d48', '#fb7185', '#fda4af', '#ffffff'] },
    { id: 'dark-nord',       label: 'Nordic Mist',                 isLight: false, particles: ['#60a5fa', '#7dd3fc', '#93c5fd', '#e0f2fe'] },
    { id: 'dark-sage',       label: 'Sage Forest',                 isLight: false, particles: ['#34d399', '#6ee7b7', '#a7f3d0', '#ecfdf5'] },
    { id: 'dark-lavender',   label: 'Lavender Dusk',               isLight: false, particles: ['#a78bfa', '#c4b5fd', '#ddd6fe', '#f5f3ff'] },
    { id: 'dark-filament',   label: 'Warm Filament',               isLight: false, particles: ['#f59e0b', '#fbbf24', '#fde68a', '#fffbeb'] },
    { id: 'dark-teal',       label: 'Teal Lagoon',                 isLight: false, particles: ['#2dd4bf', '#5eead4', '#99f6e4', '#f0fdfa'] },
    { id: 'light-warm',      label: 'Warm Paper',                  isLight: true,  particles: ['#d97706', '#f59e0b', '#fbbf24'] },
    { id: 'light-mint',      label: 'Mint Breeze',                 isLight: true,  particles: ['#059669', '#10b981', '#34d399'] },
    { id: 'light-sky',       label: 'Soft Sky',                    isLight: true,  particles: ['#0284c7', '#0ea5e9', '#38bdf8'] },
    { id: 'contrast-cobalt', label: 'Cobalt & Marigold',           isLight: false, particles: ['#fbbf24', '#fde047', '#38bdf8', '#ffffff'] }
  ];

  const THEME_STORAGE_KEY = 'sangharsha_bulb_theme_v3';
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const ambientLight = document.getElementById('ambientBulbLight');
  const themeToast = document.getElementById('themeToast');
  let toastTimeout = null;

  const savedThemeId = localStorage.getItem(THEME_STORAGE_KEY);
  let currentThemeIndex = Math.max(0, THEMES.findIndex((t) => t.id === savedThemeId));

  function showToast(message, duration = 1800) {
    if (!themeToast) return;
    themeToast.textContent = message;
    themeToast.classList.add('show');
    clearTimeout(toastTimeout);
    if (duration > 0) {
      toastTimeout = setTimeout(() => themeToast.classList.remove('show'), duration);
    }
  }

  function applyTheme(index, showFeedback = false) {
    currentThemeIndex = index;
    const theme = THEMES[index];
    document.body.setAttribute('data-theme', theme.id);
    localStorage.setItem(THEME_STORAGE_KEY, theme.id);
    if (themeToggleBtn) {
      themeToggleBtn.title = `Lighting: ${theme.label} (click to switch)`;
      themeToggleBtn.setAttribute('aria-label', `Current lighting: ${theme.label}. Click to switch.`);
    }
    if (showFeedback) {
      themeToggleBtn?.classList.remove('pop');
      void themeToggleBtn?.offsetWidth;
      themeToggleBtn?.classList.add('pop');
      setTimeout(() => themeToggleBtn?.classList.remove('pop'), 300);

      ambientLight?.classList.remove('flash');
      void ambientLight?.offsetWidth;
      ambientLight?.classList.add('flash');
      showToast(`💡 ${theme.label}`);
    }
  }

  applyTheme(currentThemeIndex, false);
  function cycleTheme() { applyTheme((currentThemeIndex + 1) % THEMES.length, true); }
  themeToggleBtn?.addEventListener('click', cycleTheme);

  // 6. Malshree Dhun, Mangal Dhun & Jingle Bells + Kites + Christmas Vibes
  const playMusicBtn = document.getElementById('playMusicBtn');
  const playMangalBtn = document.getElementById('playMangalBtn');
  const playJingleBtn = document.getElementById('playJingleBtn');

  let audioCtx = null;
  let masterGain = null;
  let activeTrack = null;
  let stopTimer = null;
  let bulbTimers = [];
  let activeNodes = [];
  let kiteCleanupTimer = null;
  let xmasWaveIndex = 0;
  let xmasBreezeHandler = null;
  let xmasNavSyncHandler = null;

  const NOTE_FREQ = {
    'A3': 220.00,  'B3': 246.94,
    'C4': 261.63,  'C#4': 277.18, 'D4': 293.66, 'E4': 329.63, 'F4': 349.23, 'F#4': 369.99,
    'G4': 392.00,  'A4': 440.00,  'Bb4': 466.16, 'B4': 493.88,
    'C5': 523.25,  'C#5': 554.37, 'D5': 587.33, 'E5': 659.25, 'F5': 698.46,
    'G5': 783.99,  'A5': 880.00
  };

  // Malshree Dhun (D Major, 7/4 Time, 120 BPM)
  const MALSHREE_M = {
    1:  [['A4',1],['A4',1],['D5',1],['D5',1],['C5',1],['B4',1],['A4',1]],
    2:  [['G4',1],['A4',0.5],['Bb4',0.5],['A4',1],['G4',1],['F4',1],['E4',1],['D4',1]],
    3:  [['C#4',1],['C#4',1],['C#4',1],['D4',1],['D4',1],['E4',1],['G4',1]],
    4:  [['E4',0.5],['G4',0.5],['A4',0.5],['Bb4',0.5],['A4',1],['G4',1],['F4',1],['E4',1],['D4',1]],
    5:  [['C#4',1],['C#4',1],['C#4',1],['D4',1],['D4',1],['E4',1],['G4',1]],
    6:  [['F4',2],['E4',1],['D4',4]],
    7:  [['D5',1],['D5',1],['D5',1],['F5',1],['F5',1],['E5',1],['D5',1]],
    8:  [['D5',1],['E5',1],['D5',1],['C#5',1],['C#5',1],['D5',2]],
    9:  [['A4',1],['B4',1],['A4',1],['B4',1],['D5',1],['D5',1],['E5',1]],
    10: [['D5',1],['C5',2],['B4',2],['A4',2]],
    11: [['A4',1],['A4',1],['A4',1],['A4',1],['B4',1],['G4',1],['A4',1]],
    12: [['B4',1],['B4',1],['C#5',1],['D5',1],['D5',1],['E5',2]],
    13: [['D5',0.5],['E5',0.5],['F5',0.5],['E5',0.5],['D5',1],['D5',1],['C5',1],['B4',1],['A4',1]],
    14: [['G4',1],['A4',0.5],['Bb4',0.5],['A4',1],['G4',1],['F4',1],['E4',1],['D4',1]],
    15: [['C#4',1],['C#4',1],['C#4',1],['D4',1],['D4',1],['E4',1],['G4',1]],
    16: [['E4',0.5],['G4',0.5],['A4',0.5],['Bb4',0.5],['A4',1],['G4',1],['F4',1],['E4',1],['D4',1]],
    17: [['C#4',1],['C#4',1],['C#4',1],['D4',1],['D4',1],['E4',1],['G4',1]],
    18: [['F4',2],['E4',1],['D4',4]]
  };

  const MALSHREE_ORDER = [
    1,2,1,2, 3,4, 5,6,5,6, 7,8,7,8,
    9,10,9,10, 11,12,11,12, 13,14,13,14, 15,16, 17,18,17,18
  ];

  // Mangal Dhun (D Major, 3/4 Time, 120 BPM)
  const MANGAL_M = {
    1:  [[null,2],['C#4',0.5],['D4',0.5]],
    2:  [['E4',2],['F#4',1]],
    3:  [['G4',1],['A4',1],['B4',0.5],['A4',0.5]],
    4:  [['G4',2],['F#4',1]],
    5:  [['E4',1],['F#4',0.5],['G4',0.5],['F#4',0.5],['E4',0.5]],
    6:  [['D4',2],['C#4',1]],
    7:  [['B3',2],['C#4',1]],
    8:  [['D4',1],['E4',1],['D4',0.5],['C#4',0.5]],
    9:  [['D4',2],['C#4',0.5],['D4',0.5]],
    10: [['D4',3]],
    11: [['A3',1],['D4',1],['D4',1]],
    12: [['F#4',1],['D4',1],['F#4',0.5],['G4',0.5]],
    13: [['A4',2],['B4',1]],
    14: [['C#5',1],['D5',2]],
    15: [['C#5',2],['B4',1]],
    16: [['A4',2],['G4',1]],
    17: [['F#4',2],['E4',1]],
    18: [['D4',3]],
    19: [['D4',2],['C#4',0.5],['D4',0.5]],
    29: [['A4',2],['A4',1]],
    30: [['B4',2],['B4',1]],
    31: [['D5',2],['D5',1]],
    32: [['D5',3]],
    33: [['D5',1],['C#5',1],['E5',1]],
    34: [['D5',2],['D5',1]],
    35: [['C#5',2],['B4',1]],
    36: [['B4',1],['C#5',0.5],['D5',0.5],['C#5',0.5],['B4',0.5]],
    37: [['A4',2],['A4',1]],
    54: [['D4',2],['C#4',1]],
    55: [['B3',2],['C#4',1]],
    56: [['D4',1],['E4',1],['D4',0.5],['C#4',0.5]],
    57: [['D4',3]],
    62: [['D4',1],['F#4',1],['A4',1]],
    63: [['D5',6]]
  };

  const MANGAL_ORDER = [
    1, 2,3,4,5,6,7,8,9, 2,3,4,5,6,7,8,10,
    11,12,13,14,15,16,17,18, 11,12,13,14,15,16,17,19,
    2,3,4,5,6,7,8,9, 2,3,4,5,6,7,8,10,
    29,30,31,32,33,34,35,36,37, 12,13,14,15,16,17,19,
    2,3,4,5,6,7,8,9, 2,3,4,5,6,7,8,10,
    54,55,56,57, 54,55,56,57, 54,55,56,62,63
  ];

  // Jingle Bells (C Major, 4/4 Time, 120 BPM — 32 Measures)
  const JINGLE_SCORE = [
    ['G4',1],['E5',1],['D5',1],['C5',1],
    ['G4',2],[null,1],['G4',0.5],['G4',0.5],
    ['G4',1],['E5',1],['D5',1],['C5',1],
    ['A4',4],
    ['A4',1],['F5',1],['E5',1],['D5',1],
    ['B4',4],
    ['G5',1.5],['G5',0.5],['F5',1],['D5',1],
    ['E5',4],
    ['G4',1],['E5',1],['D5',1],['C5',1],
    ['G4',2],[null,1],['G4',0.5],['G4',0.5],
    ['G4',1],['E5',1],['D5',1],['C5',1],
    ['A4',4],
    ['A4',1],['F5',1],['E5',1],['D5',1],
    ['G5',1],['G5',1],['G5',1],['G5',1],
    ['A5',1],['G5',1],['F5',1],['D5',1],
    ['C5',2],['G5',2],
    ['E4',1],['E4',1],['E4',2],
    ['E4',1],['E4',1],['E4',2],
    ['E4',1],['G4',1],['C4',1],['D4',1],
    ['E4',4],
    ['F4',1],['F4',1],['F4',1],['F4',1],
    ['F4',1],['E4',1],['E4',1],['E4',0.5],['E4',0.5],
    ['E4',1],['D4',1],['D4',1],['E4',1],
    ['D4',2],['G4',2],
    ['E4',1],['E4',1],['E4',2],
    ['E4',1],['E4',1],['E4',2],
    ['E4',1],['G4',1],['C4',1],['D4',1],
    ['E4',4],
    ['F4',1],['F4',1],['F4',1],['F4',1],
    ['F4',1],['E4',1],['E4',1],['E4',0.5],['E4',0.5],
    ['G4',1],['G4',1],['F4',1],['D4',1],
    ['C4',2],['C5',2]
  ];

  // --- Visual Effects: Dashain Kites & Christmas Vibes ---
  function createKiteSVG(primaryColor, secondaryColor) {
    return `
      <svg class="kite-svg" viewBox="0 0 80 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M40 42 Q26 78 6 116" fill="none" stroke="rgba(100,116,139,0.4)" stroke-width="1" stroke-dasharray="3 3" />
        <g class="kite-tail">
          <path d="M40 72 Q48 86 38 98 Q30 108 42 118" fill="none" stroke="${secondaryColor}" stroke-width="2.2" stroke-linecap="round" />
          <polygon points="39,86 45,83 43,90" fill="${primaryColor}" />
          <polygon points="37,102 31,99 33,106" fill="${primaryColor}" />
        </g>
        <polygon points="40,4 68,38 40,72" fill="${primaryColor}" />
        <polygon points="40,4 12,38 40,72" fill="${secondaryColor}" />
        <line x1="40" y1="4" x2="40" y2="72" stroke="rgba(15,23,42,0.45)" stroke-width="1.4" />
        <path d="M12 38 Q40 24 68 38" fill="none" stroke="rgba(15,23,42,0.45)" stroke-width="1.4" />
      </svg>`;
  }

  function startKites() {
    clearTimeout(kiteCleanupTimer);
    let sky = document.getElementById('kiteSky');
    if (!sky) {
      sky = document.createElement('div');
      sky.id = 'kiteSky';
      sky.setAttribute('aria-hidden', 'true');
      document.body.appendChild(sky);
    }

    const palette = [
      'var(--accent-color)', '#fbbf24', '#38bdf8', '#fb7185',
      '#34d399', '#a78bfa', '#f97316', '#f472b6', '#fde047'
    ];
    const rand = (min, max) => Math.random() * (max - min) + min;
    const pick = () => palette[Math.floor(Math.random() * palette.length)];

    let html = '';
    for (let i = 0; i < 9; i++) {
      const c1 = i % 3 === 0 ? 'var(--accent-color)' : pick();
      let c2 = pick();
      if (c2 === c1) c2 = '#fbbf24';

      const dirClass = Math.random() < 0.5 ? 'dir-right' : 'dir-left';
      html += `
        <div class="kite-wrap ${dirClass}" style="--kite-top:${rand(6, 82).toFixed(1)}vh;--kite-size:${rand(36, 66).toFixed(0)}px;--kite-dur:${rand(14, 26).toFixed(1)}s;--kite-delay:${(-rand(0, 24)).toFixed(1)}s;--bob-dur:${rand(2.6, 4.6).toFixed(1)}s;--dy1:${rand(-12, 12).toFixed(1)}vh;--dy2:${rand(-12, 12).toFixed(1)}vh;--dy3:${rand(-12, 12).toFixed(1)}vh;">
          ${createKiteSVG(c1, c2)}
        </div>`;
    }

    sky.innerHTML = html;
    requestAnimationFrame(() => sky.classList.add('flying'));
  }

  function stopKites() {
    const sky = document.getElementById('kiteSky');
    if (!sky) return;
    sky.classList.remove('flying');
    clearTimeout(kiteCleanupTimer);
    kiteCleanupTimer = setTimeout(() => {
      if (activeTrack !== 'malshree' && activeTrack !== 'mangal' && sky) sky.innerHTML = '';
    }, 2300);
  }

  function syncChristmasNavOffset() {
    const layer = document.getElementById('christmasVibe');
    if (!layer) return;
    const navRect = navbar?.getBoundingClientRect();
    const bottom = navRect ? Math.max(0, Math.round(navRect.bottom)) : 68;
    layer.style.setProperty('--xmas-nav-bottom', `${bottom}px`);
  }

  function startChristmasVibes() {
    let layer = document.getElementById('christmasVibe');
    if (!layer) {
      layer = document.createElement('div');
      layer.id = 'christmasVibe';
      layer.setAttribute('aria-hidden', 'true');
      document.body.appendChild(layer);
    }

    syncChristmasNavOffset();

    if (!layer.children.length) {
      const garland = document.createElement('div');
      garland.id = 'xmasGarland';

      // 3 gentle scallops hugging the bottom edge of the navbar
      const wirePath = 'M 0,2 Q 200,26 400,2 Q 600,26 800,2 Q 1000,26 1200,2';
      garland.innerHTML = `
        <svg class="xmas-wire-svg" viewBox="0 0 1200 32" preserveAspectRatio="none">
          <path class="xmas-wire-base" d="${wirePath}" />
          <path class="xmas-wire-shine" d="${wirePath}" />
        </svg>
      `;

      const wireYAtPct = (pct) => {
        const seg = (pct / 100) * 3;
        const t = pct >= 100 ? 1 : seg - Math.floor(seg);
        return 2 + 48 * t * (1 - t);
      };

      const colors = ['#f43f5e', '#fbbf24', '#34d399', '#38bdf8', '#f472b6', '#fb923c'];

      // Pin stars where the 3 scallops meet
      [33.33, 66.67].forEach((pct) => {
        const pin = document.createElement('span');
        pin.className = 'xmas-pin';
        pin.textContent = '✦';
        pin.style.left = `${pct}%`;
        garland.appendChild(pin);
      });

      // 15 roofline bulbs along the 3 arcs
      const arcStops = [0.15, 0.33, 0.50, 0.67, 0.85];
      let bulbIdx = 0;
      for (let arc = 0; arc < 3; arc++) {
        arcStops.forEach((t) => {
          const xPct = ((arc + t) / 3) * 100;
          const yPx = wireYAtPct(xPct);

          const wrap = document.createElement('div');
          wrap.className = 'xmas-bulb-wrap';
          wrap.style.left = `${xPct.toFixed(2)}%`;
          wrap.style.top = `${yPx.toFixed(1)}px`;
          wrap.dataset.xpct = xPct.toFixed(2);

          const sway = document.createElement('div');
          sway.className = 'xmas-bulb-sway';
          sway.style.setProperty('--sway-dur', `${(3.0 + Math.random() * 1.8).toFixed(2)}s`);
          sway.style.setProperty('--sway-delay', `${(-Math.random() * 3).toFixed(2)}s`);

          const socket = document.createElement('div');
          socket.className = 'xmas-socket';

          const bulb = document.createElement('div');
          bulb.className = 'xmas-bulb';
          bulb.style.setProperty('--bulb-c', colors[bulbIdx % colors.length]);
          bulb.style.setProperty('--twinkle-dur', `${(1.4 + Math.random() * 1.3).toFixed(2)}s`);
          bulb.style.setProperty('--twinkle-delay', `${(-Math.random() * 2).toFixed(2)}s`);

          sway.appendChild(socket);
          sway.appendChild(bulb);
          wrap.appendChild(sway);
          garland.appendChild(wrap);
          bulbIdx++;
        });
      }

      // Window-frame cascading side curtain strands + 2 subtle pin accents
      const drops = [
        { xPct: 1.6,   len: 260, beads: 4, inner: false },
        { xPct: 4.4,   len: 165, beads: 3, inner: true  },
        { xPct: 7.4,   len: 92,  beads: 2, inner: true  },
        { xPct: 33.33, len: 42,  beads: 1, inner: true  },
        { xPct: 66.67, len: 42,  beads: 1, inner: true  },
        { xPct: 92.6,  len: 92,  beads: 2, inner: true  },
        { xPct: 95.6,  len: 165, beads: 3, inner: true  },
        { xPct: 98.4,  len: 260, beads: 4, inner: false }
      ];

      drops.forEach((d, dIdx) => {
        const drop = document.createElement('div');
        drop.className = `xmas-drop${d.inner ? ' drop-inner' : ''}`;
        drop.style.left = `${d.xPct}%`;
        drop.style.top = `${wireYAtPct(d.xPct).toFixed(1)}px`;
        drop.style.setProperty('--drop-len', `${d.len}px`);
        drop.dataset.xpct = d.xPct;

        const inner = document.createElement('div');
        inner.className = 'xmas-drop-inner';
        inner.style.setProperty('--sway-dur', `${(4.0 + Math.random() * 2.4).toFixed(2)}s`);
        inner.style.setProperty('--sway-delay', `${(-Math.random() * 4).toFixed(2)}s`);

        for (let b = 1; b <= d.beads; b++) {
          const bead = document.createElement('span');
          bead.className = 'xmas-drop-bead';
          bead.style.top = `${(b / (d.beads + 0.6)) * 100}%`;
          bead.style.setProperty('--bulb-c', colors[(dIdx + b) % colors.length]);
          bead.style.setProperty('--twinkle-dur', `${(1.5 + Math.random() * 1.4).toFixed(2)}s`);
          bead.style.setProperty('--twinkle-delay', `${(-Math.random() * 2).toFixed(2)}s`);
          inner.appendChild(bead);
        }

        const star = document.createElement('span');
        star.className = 'xmas-drop-star';
        star.textContent = '✦';
        star.style.setProperty('--bulb-c', colors[dIdx % colors.length]);
        inner.appendChild(star);

        drop.appendChild(inner);
        garland.appendChild(drop);
      });

      layer.appendChild(garland);

      // Mix crisp snowflakes + soft bokeh snow orbs
      const glyphs = ['❄', '❅', '❆', '•'];
      for (let i = 0; i < 40; i++) {
        const flake = document.createElement('span');
        const isBokeh = i % 4 === 0;
        flake.className = isBokeh ? 'snowflake bokeh' : 'snowflake';
        if (!isBokeh) flake.textContent = glyphs[i % glyphs.length];
        flake.style.setProperty('--flake-left', `${(Math.random() * 100).toFixed(2)}vw`);
        flake.style.setProperty('--flake-size', `${(isBokeh ? 7 + Math.random() * 9 : 10 + Math.random() * 11).toFixed(1)}px`);
        flake.style.setProperty('--flake-dur', `${(7 + Math.random() * 8).toFixed(2)}s`);
        flake.style.setProperty('--flake-delay', `${(-Math.random() * 12).toFixed(2)}s`);
        flake.style.setProperty('--flake-drift', `${(Math.random() * 70 - 35).toFixed(0)}px`);
        flake.style.setProperty('--flake-opacity', `${(0.45 + Math.random() * 0.45).toFixed(2)}`);
        layer.appendChild(flake);
      }
    }

    // Keep roofline glued to #navbar's bottom edge as it shrinks/sticks on scroll
    if (!xmasNavSyncHandler) {
      xmasNavSyncHandler = () => syncChristmasNavOffset();
      window.addEventListener('scroll', xmasNavSyncHandler, { passive: true });
      window.addEventListener('resize', xmasNavSyncHandler, { passive: true });
    }

    // Cursor breeze: gently sway nearby roofline bulbs & side curtain strands
    if (!xmasBreezeHandler) {
      xmasBreezeHandler = (e) => {
        const items = layer.querySelectorAll('.xmas-bulb-wrap, .xmas-drop');
        const mousePct = (e.clientX / window.innerWidth) * 100;
        const navBottom = parseFloat(layer.style.getPropertyValue('--xmas-nav-bottom')) || 68;
        const nearTop = e.clientY >= navBottom - 30 && e.clientY <= navBottom + 280;

        items.forEach((el) => {
          const dist = parseFloat(el.dataset.xpct) - mousePct;
          if (nearTop && Math.abs(dist) < 12) {
            const strength = el.classList.contains('xmas-drop') ? 10 : 20;
            const tilt = (dist >= 0 ? 1 : -1) * (1 - Math.abs(dist) / 12) * strength;
            el.style.setProperty('--breeze-deg', `${tilt.toFixed(1)}deg`);
          } else {
            el.style.setProperty('--breeze-deg', '0deg');
          }
        });
      };
      window.addEventListener('mousemove', xmasBreezeHandler, { passive: true });
    }

    requestAnimationFrame(() => layer.classList.add('active'));
  }

  function triggerXmasWave(isDownbeat = false, note = null) {
    const layer = document.getElementById('christmasVibe');
    if (!layer || !layer.classList.contains('active')) return;

    // 1. Roofline 3-bulb traveling starburst wave
    const wraps = layer.querySelectorAll('.xmas-bulb-wrap');
    if (wraps.length) {
      for (let offset = 0; offset < 3; offset++) {
        const target = wraps[(xmasWaveIndex + offset) % wraps.length];
        target.classList.add('wave-hit');
        setTimeout(() => target.classList.remove('wave-hit'), 260);
      }
      xmasWaveIndex = (xmasWaveIndex + 1) % wraps.length;
    }

    // 2. Hanging curtain strands: pitch-reactive waterfall cascade mirrored left & right
    const drops = Array.from(layer.querySelectorAll('.xmas-drop'));
    if (drops.length) {
      const freq = note && NOTE_FREQ[note] ? NOTE_FREQ[note] : 440;
      const pairCount = Math.ceil(drops.length / 2);
      const norm = Math.min(1, Math.max(0, (freq - 260) / (880 - 260)));
      const pairIdx = Math.min(pairCount - 1, Math.floor(norm * pairCount));

      const activeDrops = isDownbeat
        ? drops
        : [drops[pairIdx], drops[drops.length - 1 - pairIdx]].filter(Boolean);

      activeDrops.forEach((drop) => {
        const beads = drop.querySelectorAll('.xmas-drop-bead');
        const star = drop.querySelector('.xmas-drop-star');
        beads.forEach((bead, bIdx) => {
          setTimeout(() => {
            bead.classList.add('note-hit');
            setTimeout(() => bead.classList.remove('note-hit'), 220);
          }, bIdx * 45);
        });
        if (star) {
          setTimeout(() => {
            star.classList.add('note-hit');
            setTimeout(() => star.classList.remove('note-hit'), 260);
          }, beads.length * 45);
        }
      });
    }

    // 3. Downbeat wire & glow shimmer
    if (isDownbeat) {
      layer.classList.add('beat-pulse');
      setTimeout(() => layer.classList.remove('beat-pulse'), 280);
    }
  }

  function stopChristmasVibes() {
    const layer = document.getElementById('christmasVibe');
    if (layer) {
      layer.classList.remove('active', 'beat-pulse');
    }
    if (xmasBreezeHandler) {
      window.removeEventListener('mousemove', xmasBreezeHandler);
      xmasBreezeHandler = null;
    }
    if (xmasNavSyncHandler) {
      window.removeEventListener('scroll', xmasNavSyncHandler);
      window.removeEventListener('resize', xmasNavSyncHandler);
      xmasNavSyncHandler = null;
    }
  }

  // --- Audio Synthesis ---
  function pulseBulb(isDownbeat = false) {
    themeToggleBtn?.classList.add('music-pulse');
    setTimeout(() => themeToggleBtn?.classList.remove('music-pulse'), 180);
    if (isDownbeat && ambientLight) {
      ambientLight.classList.remove('flash');
      void ambientLight.offsetWidth;
      ambientLight.classList.add('flash');
    }
  }

  function scheduleNote(freq, startTime, duration) {
    if (!freq || !masterGain) return;
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();

    osc1.type = 'triangle';
    osc2.type = 'sawtooth';
    osc1.frequency.setValueAtTime(freq, startTime);
    osc2.frequency.setValueAtTime(freq * 1.002, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, startTime);
    filter.frequency.exponentialRampToValueAtTime(650, startTime + duration);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(0.16, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration * 0.95);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration);
    osc2.stop(startTime + duration);
    activeNodes.push(osc1, osc2);
  }

  function scheduleMadal(startTime, accent = false) {
    if (!masterGain) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(accent ? 145 : 110, startTime);
    osc.frequency.exponentialRampToValueAtTime(52, startTime + 0.12);
    gain.gain.setValueAtTime(accent ? 0.13 : 0.06, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.14);
    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(startTime);
    osc.stop(startTime + 0.15);
    activeNodes.push(osc);
  }

  function scheduleBellNote(freq, startTime, duration) {
    if (!freq || !masterGain) return;
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const overtoneGain = audioCtx.createGain();
    const gain = audioCtx.createGain();

    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, startTime);
    osc2.frequency.setValueAtTime(freq * 2, startTime);
    overtoneGain.gain.value = 0.22;

    const ring = Math.max(duration, 0.38);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(0.18, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + ring);

    osc1.connect(gain);
    osc2.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(masterGain);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + ring + 0.02);
    osc2.stop(startTime + ring + 0.02);
    activeNodes.push(osc1, osc2);
  }

  function scheduleSleighBell(startTime, accent = false) {
    if (!masterGain) return;
    const bufferSize = Math.floor(audioCtx.sampleRate * 0.09);
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }

    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;
    const bandpass = audioCtx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = accent ? 6800 : 5400;
    bandpass.Q.value = 4;

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(accent ? 0.12 : 0.06, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.09);

    noise.connect(bandpass);
    bandpass.connect(gain);
    gain.connect(masterGain);
    noise.start(startTime);
    activeNodes.push(noise);
  }

  function resetMusicButtons() {
    if (playMangalBtn) {
      playMangalBtn.classList.remove('playing');
      playMangalBtn.innerHTML = '<i class="fa-solid fa-music"></i> <span>Play Mangal Dhun</span>';
    }
    if (playMusicBtn) {
      playMusicBtn.classList.remove('playing');
      playMusicBtn.innerHTML = '<i class="fa-solid fa-music"></i> <span>Play Malshree Dhun</span>';
    }
    if (playJingleBtn) {
      playJingleBtn.classList.remove('playing');
      playJingleBtn.innerHTML = '<i class="fa-solid fa-snowflake"></i> <span>Play Jingle Bells</span>';
    }
  }

  function stopDhun() {
    activeTrack = null;
    if (['#malshree', '#mangal', '#jingle'].includes(window.location.hash.toLowerCase())) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    clearTimeout(stopTimer);
    bulbTimers.forEach(clearTimeout);
    bulbTimers = [];
    activeNodes.forEach((osc) => { try { osc.stop(); } catch (_) {} });
    activeNodes = [];
    if (masterGain) {
      try { masterGain.disconnect(); } catch (_) {}
      masterGain = null;
    }
    themeToggleBtn?.classList.remove('music-pulse');
    resetMusicButtons();
    stopKites();
    stopChristmasVibes();
  }

  async function playDhun(trackName) {
    const wasSame = activeTrack === trackName;
    stopDhun();
    if (wasSame) return;

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') await audioCtx.resume();

    masterGain = audioCtx.createGain();
    masterGain.gain.value = 1;
    masterGain.connect(audioCtx.destination);

    activeTrack = trackName;
    history.replaceState(null, '', `#${trackName}`);
    const beatSec = 60 / 120;
    let t = audioCtx.currentTime + 0.1;

    if (trackName === 'jingle') {
      startChristmasVibes();
      if (playJingleBtn) {
        playJingleBtn.classList.add('playing');
        playJingleBtn.innerHTML = '<i class="fa-solid fa-stop"></i> <span>Stop Jingle Bells</span>';
      }
      for (let b = 0; b < 128; b++) {
        scheduleSleighBell(t + b * beatSec, b % 2 === 0);
      }
      JINGLE_SCORE.forEach(([note, beats], idx) => {
        const dur = beats * beatSec;
        const delayMs = (t - audioCtx.currentTime) * 1000;
        scheduleBellNote(note ? NOTE_FREQ[note] : null, t, dur);
        if (note) {
          bulbTimers.push(setTimeout(() => {
            pulseBulb(idx % 4 === 0);
            triggerXmasWave(idx % 4 === 0, note);
          }, Math.max(0, delayMs)));
        }
        t += dur;
      });
    } else {
      startKites();
      const isMalshree = trackName === 'malshree';
      const btn = isMalshree ? playMusicBtn : playMangalBtn;
      const stopLabel = isMalshree ? 'Stop Malshree Dhun' : 'Stop Mangal Dhun';
      if (btn) {
        btn.classList.add('playing');
        btn.innerHTML = `<i class="fa-solid fa-stop"></i> <span>${stopLabel}</span>`;
      }

      [146.83, 220.0].forEach((freq) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.value = 0.032;
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start(t);
        activeNodes.push(osc);
      });

      const measures = isMalshree ? MALSHREE_M : MANGAL_M;
      const order = isMalshree ? MALSHREE_ORDER : MANGAL_ORDER;
      const rhythmBeats = isMalshree ? [0, 3, 5] : [0, 2];

      order.forEach((barNum) => {
        const barStart = t;
        rhythmBeats.forEach((b, idx) => scheduleMadal(barStart + b * beatSec, idx === 0));

        measures[barNum].forEach(([note, beats], noteIdx) => {
          const dur = beats * beatSec;
          const delayMs = (t - audioCtx.currentTime) * 1000;
          scheduleNote(note ? NOTE_FREQ[note] : null, t, dur);
          if (note) {
            bulbTimers.push(setTimeout(() => pulseBulb(noteIdx === 0), Math.max(0, delayMs)));
          }
          t += dur;
        });
      });
    }

    stopTimer = setTimeout(stopDhun, (t - audioCtx.currentTime) * 1000);
  }

  playMangalBtn?.addEventListener('click', () => playDhun('mangal'));
  playMusicBtn?.addEventListener('click', () => playDhun('malshree'));
  playJingleBtn?.addEventListener('click', () => playDhun('jingle'));

  // Direct URL hash links: #malshree, #mangal, #jingle
  function handleMusicHash() {
    const hash = window.location.hash.toLowerCase();
    const track = hash === '#malshree' ? 'malshree'
                : hash === '#mangal'   ? 'mangal'
                : hash === '#jingle'   ? 'jingle'
                : null;
    if (!track) return;

    const label = track === 'malshree' ? 'Malshree Dhun'
                : track === 'mangal'   ? 'Mangal Dhun'
                : 'Jingle Bells';

    // Show festive visuals immediately even if the browser blocks audio autoplay
    if (track === 'jingle') startChristmasVibes();
    else startKites();

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();

    if (audioCtx.state === 'running') {
      playDhun(track);
      return;
    }

    let started = false;
    const startNow = (e) => {
      if (started) return;
      started = true;
      window.removeEventListener('pointerdown', startNow);
      window.removeEventListener('keydown', startNow);
      themeToast?.classList.remove('show');
      if (e?.target?.closest?.('#playJingleBtn, #playMusicBtn, #playMangalBtn')) return;
      playDhun(track);
    };

    audioCtx.resume().then(() => {
      if (audioCtx.state === 'running') startNow();
    }).catch(() => {});

    setTimeout(() => {
      if (!started) {
        showToast(`🎵 Tap anywhere to play ${label}`, 0);
        window.addEventListener('pointerdown', startNow, { once: true });
        window.addEventListener('keydown', startNow, { once: true });
      }
    }, 150);
  }

  window.addEventListener('hashchange', handleMusicHash);
  handleMusicHash();

  // 7. Contact Form (Direct Web3Forms Delivery + Automatic mailto: Fallback)
  const WEB3FORMS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY'; // Paste your free key from https://web3forms.com/
  const contactForm = document.getElementById('contactForm');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const formStatus = document.getElementById('formStatus');

  function copyEmailToClipboard() {
    navigator.clipboard.writeText('sdhital4@mail.ccsf.edu').then(() => {
      if (formStatus) {
        formStatus.className = 'form-status success';
        formStatus.textContent = '✓ Copied: sdhital4@mail.ccsf.edu';
        setTimeout(() => { formStatus.textContent = ''; }, 3500);
      }
      showToast('✓ Email copied to clipboard');
    });
  }

  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName')?.value.trim() || '';
    const email = document.getElementById('senderEmail')?.value.trim() || '';
    const subject = document.getElementById('senderSubject')?.value.trim() || 'Portfolio Contact';
    const message = document.getElementById('senderMessage')?.value.trim() || '';
    const submitBtn = document.getElementById('submitBtn');

    if (!WEB3FORMS_KEY || WEB3FORMS_KEY === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      const bodyContent = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
      window.location.href = `mailto:sdhital4@mail.ccsf.edu?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyContent)}`;
      if (formStatus) {
        formStatus.className = 'form-status success';
        formStatus.textContent = 'Opening your email client...';
      }
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    if (formStatus) { formStatus.className = 'form-status'; formStatus.textContent = 'Sending message...'; }

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          from_name: 'Sangharsha Portfolio',
          botcheck: false,
          name,
          email,
          subject,
          message
        })
      });
      const data = await res.json();
      if (data.success) {
        contactForm.reset();
        if (formStatus) { formStatus.className = 'form-status success'; formStatus.textContent = '✓ Message sent! Thanks for reaching out.'; }
        showToast('✓ Message sent');
      } else {
        throw new Error('Submission failed');
      }
    } catch {
      if (formStatus) { formStatus.className = 'form-status error'; formStatus.textContent = 'Could not send right now—use Copy Email instead.'; }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });

  copyEmailBtn?.addEventListener('click', copyEmailToClipboard);

  // 8. Bulb-Synced Cursor Glow & Micro-Particle Trail
  const glowEl = document.getElementById('cursorGlow');
  const trailCanvas = document.getElementById('cursorTrail');
  const isDesktopPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (glowEl && trailCanvas && isDesktopPointer && !reducedMotion) {
    const ctx = trailCanvas.getContext('2d');
    const MAX_PARTICLES = 24;
    let width = (trailCanvas.width = window.innerWidth);
    let height = (trailCanvas.height = window.innerHeight);
    let targetX = -500, targetY = -500, currentX = -500, currentY = -500;
    let lastSpawnX = null, lastSpawnY = null, isReadingText = false, particles = [], rafId = null;

    window.addEventListener('resize', () => {
      width = trailCanvas.width = window.innerWidth;
      height = trailCanvas.height = window.innerHeight;
    });

    function spawnSubtleParticle(x, y) {
      const activeTheme = THEMES[currentThemeIndex];
      const color = activeTheme.particles[Math.floor(Math.random() * activeTheme.particles.length)];
      particles.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35 - 0.12,
        radius: Math.random() * 1.8 + 1.4,
        color,
        alpha: activeTheme.isLight ? 0.55 : 0.72,
        decay: 0.028 + Math.random() * 0.014
      });
      if (particles.length > MAX_PARTICLES) particles.shift();
    }

    function animate() {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      glowEl.style.setProperty('--mx', `${currentX}px`);
      glowEl.style.setProperty('--my', `${currentY}px`);

      ctx.clearRect(0, 0, width, height);
      const isLight = THEMES[currentThemeIndex].isLight;

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy; p.alpha -= p.decay; p.radius *= 0.985;
        if (p.alpha <= 0.01 || p.radius <= 0.3) { particles.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = isLight ? 6 : 10;
        ctx.shadowColor = p.color;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (Math.abs(targetX - currentX) > 0.5 || Math.abs(targetY - currentY) > 0.5 || particles.length > 0) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    }

    window.addEventListener('mousemove', (e) => {
      targetX = e.clientX; targetY = e.clientY;
      glowEl.style.opacity = '1';
      isReadingText = Boolean(e.target.closest('p, input, textarea'));
      glowEl.classList.toggle('is-reading', isReadingText);
      if (!isReadingText && (lastSpawnX === null || Math.hypot(targetX - lastSpawnX, targetY - lastSpawnY) > 16)) {
        spawnSubtleParticle(currentX === -500 ? targetX : currentX, currentY === -500 ? targetY : currentY);
        lastSpawnX = targetX; lastSpawnY = targetY;
      }
      if (!rafId) rafId = requestAnimationFrame(animate);
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      glowEl.style.opacity = '0'; lastSpawnX = null; lastSpawnY = null;
    });
  }

  // 9. Card-Edge Light Reflection
  if (isDesktopPointer && !reducedMotion) {
    document.querySelectorAll('.glow-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--card-mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--card-my', `${e.clientY - rect.top}px`);
      }, { passive: true });
    });
  }

  // 10. Developer Command Palette (Ctrl+K / Cmd+K)
  const cmdModal = document.getElementById('cmdModal');
  const cmdInput = document.getElementById('cmdInput');
  const cmdList = document.getElementById('cmdList');
  const cmdPaletteBtn = document.getElementById('cmdPaletteBtn');
  const cmdCloseBtn = document.getElementById('cmdCloseBtn');

  const COMMANDS = [
    { icon: 'fa-lightbulb', label: 'Switch Bulb Lighting Color', tag: 'Theme', action: cycleTheme },
    { icon: 'fa-file-pdf', label: 'Open Resume (PDF)', tag: 'Resume', action: () => window.open('resume/Sangharsha_Dhital_Resume.pdf', '_blank', 'noreferrer') },
    { icon: 'fa-music', label: 'Play / Stop Malshree Dhun', tag: 'Audio', action: () => playDhun('malshree') },
    { icon: 'fa-music', label: 'Play / Stop Mangal Dhun', tag: 'Audio', action: () => playDhun('mangal') },
    { icon: 'fa-snowflake', label: 'Play / Stop Jingle Bells', tag: 'Audio', action: () => playDhun('jingle') },
    { icon: 'fa-copy', label: 'Copy Email (sdhital4@mail.ccsf.edu)', tag: 'Contact', action: copyEmailToClipboard },
    { icon: 'fa-user', label: 'Jump to About Me', tag: 'Section', action: () => location.hash = '#about' },
    { icon: 'fa-laptop-code', label: 'Jump to Featured Projects', tag: 'Section', action: () => location.hash = '#services' },
    { icon: 'fa-code', label: 'Jump to Skills & Proficiencies', tag: 'Section', action: () => location.hash = '#skills' },
    { icon: 'fa-palette', label: 'Jump to Creative Pursuits', tag: 'Section', action: () => location.hash = '#hobby' },
    { icon: 'fa-envelope', label: 'Jump to Contact Form', tag: 'Section', action: () => location.hash = '#contact' },
    { icon: 'fa-brands fa-github', label: 'Open GitHub Profile', tag: 'Link', action: () => window.open('https://github.com/SangharshaDhital', '_blank', 'noreferrer') },
    { icon: 'fa-brands fa-linkedin-in', label: 'Open LinkedIn Profile', tag: 'Link', action: () => window.open('https://www.linkedin.com/in/-dhital', '_blank', 'noreferrer') }
  ];

  let filteredCommands = [...COMMANDS], selectedIdx = 0;

  function renderCommands() {
    if (!cmdList) return;
    cmdList.innerHTML = '';
    filteredCommands.forEach((cmd, idx) => {
      const li = document.createElement('li');
      li.className = `cmd-item${idx === selectedIdx ? ' selected' : ''}`;
      const iconClass = cmd.icon.startsWith('fa-brands') ? cmd.icon : `fa-solid ${cmd.icon}`;
      li.innerHTML = `<span class="cmd-item-left"><i class="${iconClass}"></i> ${cmd.label}</span><span class="cmd-item-tag">${cmd.tag}</span>`;
      li.addEventListener('click', () => { cmd.action(); closeCmdPalette(); });
      cmdList.appendChild(li);
    });
  }

  function openCmdPalette() {
    if (!cmdModal) return;
    cmdModal.classList.add('open');
    cmdModal.setAttribute('aria-hidden', 'false');
    if (cmdInput) {
      cmdInput.value = '';
      filteredCommands = [...COMMANDS];
      selectedIdx = 0;
      renderCommands();
      setTimeout(() => cmdInput.focus(), 50);
    }
  }

  function closeCmdPalette() {
    cmdModal?.classList.remove('open');
    cmdModal?.setAttribute('aria-hidden', 'true');
  }

  cmdPaletteBtn?.addEventListener('click', openCmdPalette);
  cmdCloseBtn?.addEventListener('click', closeCmdPalette);
  cmdModal?.addEventListener('click', (e) => { if (e.target === cmdModal) closeCmdPalette(); });
  cmdInput?.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase().trim();
    filteredCommands = COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
    selectedIdx = 0;
    renderCommands();
  });

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      cmdModal?.classList.contains('open') ? closeCmdPalette() : openCmdPalette();
    } else if (cmdModal?.classList.contains('open')) {
      if (e.key === 'Escape') closeCmdPalette();
      else if (e.key === 'ArrowDown') { e.preventDefault(); selectedIdx = (selectedIdx + 1) % Math.max(1, filteredCommands.length); renderCommands(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); selectedIdx = (selectedIdx - 1 + filteredCommands.length) % Math.max(1, filteredCommands.length); renderCommands(); }
      else if (e.key === 'Enter' && filteredCommands[selectedIdx]) { e.preventDefault(); filteredCommands[selectedIdx].action(); closeCmdPalette(); }
    }
  });

  // 11. Scroll Progress Hairline & Staggered Scroll-Reveal
  const scrollProgress = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    if (!scrollProgress) return;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress.style.width = `${docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0}%`;
  }, { passive: true });

  const revealTargets = document.querySelectorAll('.about-content, .services .card, .skill-item, .hobby-card, .contact-content');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((el, idx) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${(idx % 4) * 70}ms`;
      revealObserver.observe(el);
    });
  }

  // 12. Active Navbar Scroll-Spy & Live GitHub Repos Feed
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('#navMenu a');
  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const spyObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach((sec) => spyObserver.observe(sec));
  }

  const githubFeed = document.getElementById('githubFeed');
  const githubReposGrid = document.getElementById('githubReposGrid');
  if (githubFeed && githubReposGrid) {
    fetch('https://api.github.com/users/SangharshaDhital/repos?sort=updated&per_page=6')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((repos) => {
        const recent = repos.filter((r) => !r.fork).slice(0, 3);
        if (!recent.length) return;
        githubReposGrid.innerHTML = recent.map((repo) => `
          <a href="${repo.html_url}" target="_blank" rel="noreferrer" class="repo-card">
            <div class="repo-name">${repo.name}</div>
            <p class="repo-desc">${repo.description || 'Software engineering project repository.'}</p>
            <div class="repo-meta">
              ${repo.language ? `<span><i class="fa-solid fa-code"></i> ${repo.language}</span>` : ''}
              <span><i class="fa-regular fa-star"></i> ${repo.stargazers_count}</span>
            </div>
          </a>
        `).join('');
        githubFeed.classList.add('loaded');
      })
      .catch(() => {});
  }

  // 13. Footer Copyright Year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});