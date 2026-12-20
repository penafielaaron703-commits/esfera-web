/* ==========================================================================
   ESFERA — Interactividad Fase 1
   Parallax 3D fluido, selector de disciplinas, menú móvil y avisos de fase
   ========================================================================== */

(() => {
  'use strict';

  const SPORTS = [
    {
      id: 'futbol',
      watermark: 'FÚTBOL',
      accentWord: 'juego',
      description:
        'Balones oficiales de competición calibrados para césped, coliseo y arena. Tacto profesional con entrega el mismo día en Guayaquil y Samborondón.',
      model: 'Pro Match V',
      weight: '430 g',
      pressure: '0.8 bar',
      surface: 'Césped natural & sintético',
      nextLabel: '02 / Básquet',
    },
    {
      id: 'basquet',
      watermark: 'BÁSQUET',
      accentWord: 'ritmo',
      description:
        'Cuero compuesto de agarre profundo y rebote uniforme para duela y cancha urbana. Precisión pensada para el clima húmedo de la costa ecuatoriana.',
      model: 'Court Grip 7',
      weight: '620 g',
      pressure: '0.55 bar',
      surface: 'Duela interior & exterior',
      nextLabel: '03 / Vóley',
    },
    {
      id: 'voley',
      watermark: 'VÓLEY',
      accentWord: 'vuelo',
      description:
        'Paneles microperforados de vuelo estable y respuesta limpia en cada saque. Elegido por ligas colegiales y clubes de Samborondón y Guayaquil.',
      model: 'Aero Touch V',
      weight: '270 g',
      pressure: '0.3 bar',
      surface: 'Coliseo & arena fina',
      nextLabel: '01 / Fútbol',
    },
  ];

  // Referencias del DOM
  const body = document.body;
  const header = document.getElementById('site-header');
  const hero = document.getElementById('inicio');
  const watermark = document.getElementById('hero-watermark');
  const titleAccent = document.getElementById('title-accent');
  const description = document.getElementById('hero-description');
  const nextBallBtn = document.getElementById('hero-next-ball');
  const nextBallLabel = document.getElementById('next-ball-label');
  const tabs = Array.from(document.querySelectorAll('.discipline-tab'));
  const ballStage = document.getElementById('ball-stage');
  const ballRig = document.getElementById('ball-rig');
  const ballShadow = document.getElementById('ball-shadow');
  const ballSheen = document.getElementById('ball-sheen');
  const ballStack = ballStage?.querySelector('.ball-stack');
  const ballImgs = Array.from(document.querySelectorAll('.ball-img'));
  const stageHint = document.getElementById('stage-hint');
  const specsWrap = document.getElementById('ball-specs');
  const specModel = document.getElementById('spec-model');
  const specWeight = document.getElementById('spec-weight');
  const specPressure = document.getElementById('spec-pressure');
  const specSurface = document.getElementById('spec-surface');

  // Drawer móvil
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const closeDrawerLinks = Array.from(document.querySelectorAll('[data-close-drawer]'));

  // Toast para anclas aún no construidas
  const toast = document.getElementById('phase-toast');
  const toastText = document.getElementById('phase-toast-text');
  const placeholderLinks = Array.from(document.querySelectorAll('[data-placeholder]'));

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let currentIndex = 0;
  let toastTimer = null;
  let specsTimer = null;
  let interacted = false;

  // Estado del motor 3D / Parallax (lerp suave en RAF)
  const target = { x: 0, y: 0, spin: 0 };
  const current = { x: 0, y: 0, spin: 0 };
  let isDragging = false;
  let dragStartX = 0;
  let dragStartSpin = 0;
  let pointerMoved = false;

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const lerp = (start, end, factor) => start + (end - start) * factor;

  /* ------------------------------------------------------------------------
     Cambio de disciplina (Fútbol / Básquet / Vóley)
     ------------------------------------------------------------------------ */
  function setSportByIndex(index, spinDelta = 28) {
    const safeIndex = (index + SPORTS.length) % SPORTS.length;
    if (safeIndex === currentIndex) return;

    const prevSport = SPORTS[currentIndex];
    const nextSport = SPORTS[safeIndex];
    currentIndex = safeIndex;

    body.setAttribute('data-sport', nextSport.id);
    target.spin += spinDelta;

    // Actualizar pestañas
    tabs.forEach((tab) => {
      const isMatch = tab.dataset.sport === nextSport.id;
      tab.classList.toggle('is-active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });

    // Animar imágenes con salida y entrada fluida
    ballImgs.forEach((img) => {
      const id = img.dataset.sport;
      if (id === nextSport.id) {
        img.classList.remove('is-exiting');
        // Force reflow para que reinicie si vuelve rápido
        void img.offsetWidth;
        img.classList.add('is-active');
      } else if (id === prevSport.id) {
        img.classList.remove('is-active');
        img.classList.add('is-exiting');
        window.setTimeout(() => img.classList.remove('is-exiting'), 620);
      } else {
        img.classList.remove('is-active', 'is-exiting');
      }
    });

    // Actualizar textos con transición limpia
    if (specsWrap) specsWrap.classList.add('is-updating');
    window.clearTimeout(specsTimer);
    specsTimer = window.setTimeout(() => {
      if (watermark) watermark.textContent = nextSport.watermark;
      if (titleAccent) titleAccent.textContent = nextSport.accentWord;
      if (description) description.textContent = nextSport.description;
      if (nextBallLabel) nextBallLabel.textContent = nextSport.nextLabel;
      if (specModel) specModel.textContent = nextSport.model;
      if (specWeight) specWeight.textContent = nextSport.weight;
      if (specPressure) specPressure.textContent = nextSport.pressure;
      if (specSurface) specSurface.textContent = nextSport.surface;
      if (specsWrap) specsWrap.classList.remove('is-updating');
    }, 170);
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      markInteracted();
      setSportByIndex(idx, idx > currentIndex ? 32 : -32);
    });
  });

  if (nextBallBtn) {
    nextBallBtn.addEventListener('click', () => {
      markInteracted();
      setSportByIndex(currentIndex + 1, 36);
    });
  }

  // Navegación con flechas de teclado en el escenario o global
  document.addEventListener('keydown', (event) => {
    if (mobileDrawer?.classList.contains('is-open')) {
      if (event.key === 'Escape') toggleDrawer(false);
      return;
    }
    if (event.key === 'ArrowRight') {
      markInteracted();
      setSportByIndex(currentIndex + 1, 30);
    } else if (event.key === 'ArrowLeft') {
      markInteracted();
      setSportByIndex(currentIndex - 1, -30);
    }
  });

  /* ------------------------------------------------------------------------
     Motor 3D / Parallax suave
     ------------------------------------------------------------------------ */
  function markInteracted() {
    if (interacted) return;
    interacted = true;
    if (stageHint) stageHint.classList.add('is-dimmed');
  }

  if (hero && !prefersReducedMotion) {
    hero.addEventListener('pointermove', (event) => {
      if (isDragging) return;
      const rect = hero.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      target.x = clamp(nx, -1, 1);
      target.y = clamp(ny, -1, 1);
    });

    hero.addEventListener('pointerleave', () => {
      target.x = 0;
      target.y = 0;
    });
  }

  // Arrastre horizontal para girar o deslizar entre balones
  if (ballStage) {
    ballStage.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 && event.pointerType === 'mouse') return;
      isDragging = true;
      pointerMoved = false;
      dragStartX = event.clientX;
      dragStartSpin = target.spin;
      markInteracted();
      ballStage.setPointerCapture?.(event.pointerId);
    });

    ballStage.addEventListener('pointermove', (event) => {
      if (!isDragging) return;
      const dx = event.clientX - dragStartX;
      if (Math.abs(dx) > 6) pointerMoved = true;
      target.spin = dragStartSpin + dx * 0.24;
      target.x = clamp(dx / 220, -1, 1);
    });

    const endDrag = (event) => {
      if (!isDragging) return;
      const dx = event.clientX - dragStartX;
      isDragging = false;
      if (Math.abs(dx) > 78) {
        setSportByIndex(dx < 0 ? currentIndex + 1 : currentIndex - 1, dx < 0 ? 40 : -40);
      } else if (!pointerMoved) {
        // Clic/toque limpio sobre el balón avanza al siguiente
        setSportByIndex(currentIndex + 1, 34);
      }
      target.x = 0;
      target.y = 0;
    };

    ballStage.addEventListener('pointerup', endDrag);
    ballStage.addEventListener('pointercancel', () => {
      isDragging = false;
    });
  }

  // Bucle de animación suave (solo transforms y variables CSS ligeras)
  function renderFrame() {
    current.x = lerp(current.x, target.x, 0.085);
    current.y = lerp(current.y, target.y, 0.085);
    current.spin = lerp(current.spin, target.spin, 0.09);

    if (ballRig) {
      ballRig.style.setProperty('--ball-tx', `${(current.x * 16).toFixed(2)}px`);
      ballRig.style.setProperty('--ball-ty', `${(current.y * 12).toFixed(2)}px`);
      ballRig.style.setProperty('--ball-rx', `${(-current.y * 11).toFixed(2)}deg`);
      ballRig.style.setProperty('--ball-ry', `${(current.x * 13).toFixed(2)}deg`);
    }

    if (ballStack) {
      ballStack.style.setProperty('--ball-spin', `${current.spin.toFixed(2)}deg`);
    }

    if (ballStage) {
      ballStage.style.setProperty('--ring-x', `${(-current.x * 18).toFixed(2)}px`);
      ballStage.style.setProperty('--ring-y', `${(-current.y * 14).toFixed(2)}px`);
      ballStage.style.setProperty('--ring-rot', `${(current.spin * 0.25).toFixed(2)}deg`);
    }

    if (ballShadow) {
      ballShadow.style.setProperty('--shadow-x', `${(-current.x * 16).toFixed(2)}px`);
      ballShadow.style.setProperty('--shadow-scale', `${(1 - current.y * 0.06).toFixed(3)}`);
    }

    if (ballSheen) {
      ballSheen.style.setProperty('--sheen-x', `${(58 - current.x * 26).toFixed(1)}%`);
      ballSheen.style.setProperty('--sheen-y', `${(28 - current.y * 22).toFixed(1)}%`);
    }

    if (watermark) {
      watermark.style.setProperty('--wm-x', `${(-current.x * 28).toFixed(2)}px`);
      watermark.style.setProperty('--wm-y', `${(-current.y * 16).toFixed(2)}px`);
    }

    window.requestAnimationFrame(renderFrame);
  }

  if (!prefersReducedMotion) {
    window.requestAnimationFrame(renderFrame);
  }

  /* ------------------------------------------------------------------------
     Estado de scroll en el Header
     ------------------------------------------------------------------------ */
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 18);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     Menú móvil
     ------------------------------------------------------------------------ */
  function toggleDrawer(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.documentElement.classList.toggle('drawer-open', open);
    body.classList.toggle('drawer-open', open);
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      toggleDrawer(!isOpen);
    });
  }

  closeDrawerLinks.forEach((link) => {
    link.addEventListener('click', () => toggleDrawer(false));
  });

  /* ------------------------------------------------------------------------
     Anclas placeholder (fases posteriores)
     ------------------------------------------------------------------------ */
  function showToast(sectionName) {
    if (!toast || !toastText) return;
    toastText.textContent = `«${sectionName}» se construirá en una próxima fase.`;
    toast.classList.add('is-visible');
    toast.setAttribute('aria-hidden', 'false');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
      toast.setAttribute('aria-hidden', 'true');
    }, 2800);
  }

  placeholderLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      showToast(link.dataset.placeholder || 'Sección');
    });
  });
})();
