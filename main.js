/**
 * CashGlass — main.js
 * Animations GSAP + ScrollTrigger, cursor personnalisé, micro-interactions
 */

/* ============================================================
   INIT GSAP PLUGINS
   ============================================================ */
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

/* ============================================================
   CURSOR PERSONNALISÉ
   ============================================================ */
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const dot    = cursor.querySelector('.cursor__dot');
  const ring   = cursor.querySelector('.cursor__ring');

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    gsap.to(dot, { x: mouseX, y: mouseY, duration: 0.1 });
  });

  // Ring suit avec inertie
  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    gsap.set(ring, { x: ringX, y: ringY });
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover effect sur éléments interactifs
  const interactives = document.querySelectorAll('a, button, .tech-card, .product__feature, .lifestyle__card');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('cursor--hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('cursor--hover'));
  });
})();

/* ============================================================
   NAVIGATION — SCROLL EFFECT + BURGER MENU
   ============================================================ */
(function initNav() {
  const nav       = document.getElementById('nav');
  const burger    = document.getElementById('navBurger');
  const mobileNav = document.getElementById('navMobile');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  // Scroll -> nav glassmorphism
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  // Burger menu toggle
  let isOpen = false;
  burger.addEventListener('click', () => {
    isOpen = !isOpen;
    mobileNav.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';

    // Animate burger spans
    const spans = burger.querySelectorAll('span');
    if (isOpen) {
      gsap.to(spans[0], { rotation: 45, y: 7, duration: 0.3 });
      gsap.to(spans[1], { opacity: 0, duration: 0.2 });
      gsap.to(spans[2], { rotation: -45, y: -7, duration: 0.3 });
    } else {
      gsap.to(spans[0], { rotation: 0, y: 0, duration: 0.3 });
      gsap.to(spans[1], { opacity: 1, duration: 0.2 });
      gsap.to(spans[2], { rotation: 0, y: 0, duration: 0.3 });
    }
  });

  // Close on link click
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      isOpen = false;
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
      const spans = burger.querySelectorAll('span');
      gsap.to(spans[0], { rotation: 0, y: 0, duration: 0.3 });
      gsap.to(spans[1], { opacity: 1, duration: 0.2 });
      gsap.to(spans[2], { rotation: 0, y: 0, duration: 0.3 });
    });
  });

  // Smooth scroll pour les liens nav
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        gsap.to(window, {
          duration: 1.2,
          scrollTo: { y: target, offsetY: 80 },
          ease: 'power3.inOut'
        });
      }
    });
  });
})();

/* ============================================================
   PARTICULES HERO
   ============================================================ */
(function initParticles() {
  const container = document.getElementById('particles');
  const count = 60;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    const x = Math.random() * 100;
    const size = Math.random() * 3 + 1;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 15;
    const color = Math.random() > 0.5 ? '#A100FF' : '#FF00B8';

    p.style.cssText = `
      left: ${x}%;
      bottom: -10px;
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      box-shadow: 0 0 ${size * 3}px ${color};
      animation-duration: ${duration}s;
      animation-delay: -${delay}s;
    `;

    container.appendChild(p);
  }
})();

/* ============================================================
   HERO — ANIMATION D'ENTRÉE
   ============================================================ */
(function initHeroAnimation() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  // Lignes du titre
  tl.to('.hero__title-line', {
    opacity: 1,
    y: 0,
    duration: 0.9,
    stagger: 0.15,
    delay: 0.3
  })
  .to('.hero__subtitle', {
    opacity: 1,
    y: 0,
    duration: 0.7
  }, '-=0.4')
  .to('.hero__actions', {
    opacity: 1,
    y: 0,
    duration: 0.7
  }, '-=0.4')
  .to('#heroGlasses', {
    opacity: 1,
    scale: 1,
    duration: 1.2,
    ease: 'power2.out'
  }, '-=0.8')
  .to('.hero__annotation', {
    opacity: 1,
    x: 0,
    duration: 0.5,
    stagger: 0.15
  }, '-=0.5')
  .to('.hero__stats', {
    opacity: 1,
    y: 0,
    duration: 0.7
  }, '-=0.3')
  .to('.hero__scroll-hint', {
    opacity: 1,
    duration: 0.5
  }, '-=0.2');
})();

/* ============================================================
   PRODUCT SECTION — SCROLL ANIMATIONS
   ============================================================ */
(function initProductAnimations() {
  // Header
  gsap.from('.product__header', {
    scrollTrigger: {
      trigger: '.product__header',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: 'power3.out'
  });

  // Image produit avec parallax
  gsap.to('#productGlasses', {
    scrollTrigger: {
      trigger: '.product__showcase',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1
    },
    y: -50,
    ease: 'none'
  });

  // Features
  gsap.to('.product__feature', {
    scrollTrigger: {
      trigger: '.product__features',
      start: 'top 75%',
      toggleActions: 'play none none none'
    },
    opacity: 1,
    x: 0,
    duration: 0.6,
    stagger: 0.15,
    ease: 'power3.out'
  });

  // Strip
  gsap.from('.product__strip-item', {
    scrollTrigger: {
      trigger: '.product__strip',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 30,
    duration: 0.6,
    stagger: 0.15,
    ease: 'power3.out'
  });
})();

/* ============================================================
   TECH SECTION — SCROLL ANIMATIONS
   ============================================================ */
(function initTechAnimations() {
  // Header
  gsap.from('.tech__header', {
    scrollTrigger: {
      trigger: '.tech__header',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: 'power3.out'
  });

  // Cards
  gsap.to('.tech-card', {
    scrollTrigger: {
      trigger: '.tech__grid',
      start: 'top 75%',
      toggleActions: 'play none none none'
    },
    opacity: 1,
    y: 0,
    duration: 0.7,
    stagger: 0.1,
    ease: 'power3.out'
  });

  // Progress bars
  ScrollTrigger.create({
    trigger: '.tech__grid',
    start: 'top 60%',
    onEnter: () => {
      document.querySelectorAll('.tech-card__bar-fill').forEach(bar => {
        bar.classList.add('animated');
      });
    }
  });
})();

/* ============================================================
   LIFESTYLE SECTION — SCROLL ANIMATIONS
   ============================================================ */
(function initLifestyleAnimations() {
  gsap.from('.lifestyle__header', {
    scrollTrigger: {
      trigger: '.lifestyle__header',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: 'power3.out'
  });

  gsap.to('.lifestyle__card', {
    scrollTrigger: {
      trigger: '.lifestyle__grid',
      start: 'top 75%',
      toggleActions: 'play none none none'
    },
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power3.out'
  });

  // Quote animation
  gsap.from('.lifestyle__quote blockquote', {
    scrollTrigger: {
      trigger: '.lifestyle__quote',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    scale: 0.95,
    duration: 1,
    ease: 'power3.out'
  });
})();

/* ============================================================
   DETAILS SECTION — SCROLL ANIMATIONS
   ============================================================ */
(function initDetailsAnimations() {
  gsap.from('.details__header', {
    scrollTrigger: {
      trigger: '.details__header',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: 'power3.out'
  });

  gsap.to('.details__item', {
    scrollTrigger: {
      trigger: '.details__grid',
      start: 'top 75%',
      toggleActions: 'play none none none'
    },
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power3.out'
  });
})();

/* ============================================================
   PACKAGING SECTION — SCROLL ANIMATIONS
   ============================================================ */
(function initPackagingAnimations() {
  gsap.from('.packaging__text', {
    scrollTrigger: {
      trigger: '.packaging__content',
      start: 'top 75%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    x: -40,
    duration: 0.9,
    ease: 'power3.out'
  });

  gsap.to('.packaging__img-wrap', {
    scrollTrigger: {
      trigger: '.packaging__content',
      start: 'top 75%',
      toggleActions: 'play none none none'
    },
    opacity: 1,
    x: 0,
    duration: 0.9,
    ease: 'power3.out'
  });
})();

/* ============================================================
   ORDER SECTION — SCROLL ANIMATIONS
   ============================================================ */
(function initOrderAnimations() {
  gsap.from('.order__content > *', {
    scrollTrigger: {
      trigger: '.order',
      start: 'top 75%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 30,
    duration: 0.7,
    stagger: 0.1,
    ease: 'power3.out'
  });
})();

/* ============================================================
   EFFET NÉON DYNAMIQUE SUR LES LUNETTES
   ============================================================ */
(function initNeonEffect() {
  const glasses = document.querySelectorAll('.hero__glasses, .product__main-img, .order__glasses-img');

  glasses.forEach(img => {
    // Animation de pulsation du glow
    gsap.to(img, {
      filter: 'drop-shadow(0 0 60px rgba(161,0,255,0.7)) drop-shadow(0 0 120px rgba(255,0,184,0.4))',
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  });
})();

/* ============================================================
   MICRO-INTERACTIONS — HOVER CARDS
   ============================================================ */
(function initMicroInteractions() {
  // Tech cards — glow au hover
  document.querySelectorAll('.tech-card').forEach(card => {
    const glow = card.querySelector('.tech-card__glow');

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      gsap.to(glow, {
        x: x - 100,
        y: y - 100,
        duration: 0.3,
        ease: 'power2.out'
      });
    });
  });

  // Product features — micro-animation
  document.querySelectorAll('.product__feature').forEach(feat => {
    feat.addEventListener('mouseenter', () => {
      gsap.to(feat.querySelector('.product__feature-icon'), {
        scale: 1.1,
        rotation: 5,
        duration: 0.3,
        ease: 'back.out(2)'
      });
    });
    feat.addEventListener('mouseleave', () => {
      gsap.to(feat.querySelector('.product__feature-icon'), {
        scale: 1,
        rotation: 0,
        duration: 0.3,
        ease: 'power2.out'
      });
    });
  });

  // Boutons — ripple effect
  document.querySelectorAll('.btn--primary').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const ripple = document.createElement('span');
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);

      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: rgba(255,255,255,0.2);
        border-radius: 50%;
        left: ${e.clientX - rect.left - size/2}px;
        top: ${e.clientY - rect.top - size/2}px;
        transform: scale(0);
        pointer-events: none;
      `;

      btn.appendChild(ripple);
      gsap.to(ripple, {
        scale: 2,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        onComplete: () => ripple.remove()
      });
    });
  });
})();

/* ============================================================
   PARALLAX SECTIONS
   ============================================================ */
(function initParallax() {
  // Orbs hero parallax au scroll
  gsap.to('.hero__orb--1', {
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1
    },
    y: -150,
    ease: 'none'
  });

  gsap.to('.hero__orb--2', {
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1
    },
    y: -80,
    ease: 'none'
  });
})();

/* ============================================================
   COUNTER ANIMATION (STATS)
   ============================================================ */
(function initCounters() {
  // Pas de compteurs numériques ici, mais on peut animer les valeurs
  // Les stats sont déjà animées via GSAP opacity/translateY
})();

/* ============================================================
   REFRESH SCROLLTRIGGER ON RESIZE
   ============================================================ */
window.addEventListener('resize', () => {
  ScrollTrigger.refresh();
});

/* ============================================================
   LOG
   ============================================================ */
console.log('%cCashGlass — See beyond. 👓', 'color: #A100FF; font-size: 16px; font-weight: bold;');
console.log('%cSite développé avec GSAP + ScrollTrigger', 'color: #FF00B8; font-size: 12px;');
