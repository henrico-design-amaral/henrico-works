(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  const body = document.body;
  const root = document.documentElement;
  const header = document.querySelector('.temp-header');
  const mobileNav = document.querySelector('.temp-mobile-nav');
  const footer = document.querySelector('.temp-footer');
  const hero = document.querySelector('.temp-hero');
  const heroGrid = document.querySelector('.temp-hero-grid');
  const method = document.querySelector('.temp-method-section');
  const methodFlow = method?.querySelector('.temp-method-flow');
  const methodSteps = methodFlow ? [...methodFlow.querySelectorAll('li')] : [];

  if (!body) return;

  let heroVisual = null;

  if (heroGrid) {
    heroVisual = document.createElement('div');
    heroVisual.className = 'temp-hero-visual';
    heroVisual.setAttribute('aria-hidden', 'true');
    heroVisual.innerHTML = `
      <div class="temp-identity-stage">
        <div class="temp-identity-card temp-identity-card--back">
          <span class="temp-identity-mark">h.</span>
        </div>
        <div class="temp-identity-card temp-identity-card--front">
          <p class="temp-identity-word">henrico.works</p>
          <p class="temp-identity-tagline">clareza em cada decisão.</p>
          <p class="temp-identity-url">www.henrico.works</p>
        </div>
      </div>
    `;
    heroGrid.appendChild(heroVisual);
  }

  const navLinks = [
    ...document.querySelectorAll('.temp-nav a[href^="#"], .temp-mobile-nav nav a[href^="#"]')
  ];

  const setActiveNav = (id) => {
    navLinks.forEach((link) => {
      const active = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  const updateMethodProgress = () => {
    if (!method || !methodFlow || !methodSteps.length) return;

    if (reduce) {
      methodFlow.style.setProperty('--method-progress', '1');
      methodSteps.forEach((step) => step.classList.add('is-passed'));
      return;
    }

    const rect = method.getBoundingClientRect();
    const vh = window.innerHeight;
    const travel = rect.height + vh * 0.5;
    const raw = (vh * 0.75 - rect.top) / Math.max(1, travel);
    const progress = Math.min(1, Math.max(0, raw));

    methodFlow.style.setProperty('--method-progress', String(progress));

    const activeIndex = Math.min(
      methodSteps.length - 1,
      Math.max(0, Math.floor(progress * methodSteps.length))
    );

    methodSteps.forEach((step, index) => {
      step.classList.toggle('is-passed', progress > 0 && index < activeIndex);
      step.classList.toggle('is-current', progress > 0 && index === activeIndex);
    });
  };

  let scrollRaf = 0;
  const syncViewport = () => {
    if (scrollRaf) return;

    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = 0;

      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      header?.classList.toggle('is-scrolled', y > 12);
      root.style.setProperty('--page-progress', String(Math.min(1, Math.max(0, y / max))));

      updateMethodProgress();

      if (!reduce && heroVisual && window.innerWidth >= 768) {
        const heroHeight = hero?.offsetHeight || window.innerHeight;
        const progress = Math.min(1, Math.max(0, y / Math.max(1, heroHeight)));
        heroVisual.style.setProperty('--hero-scroll-y', `${progress * 10}px`);
      }
    });
  };

  syncViewport();
  window.addEventListener('scroll', syncViewport, { passive:true });
  window.addEventListener('resize', syncViewport, { passive:true });

  mobileNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mobileNav.removeAttribute('open'));
  });

  const trackedSections = ['atuacao','sistema','camadas','metodo','referencias','sobre','manifesto','contato']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && trackedSections.length) {
    const locationObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (visible?.target?.id) setActiveNav(visible.target.id);
    }, {
      threshold:[0.12,0.28,0.48],
      rootMargin:'-28% 0px -58% 0px'
    });

    trackedSections.forEach((section) => locationObserver.observe(section));
  }

  if (reduce) {
    updateMethodProgress();
    return;
  }

  body.classList.add('motion-ready');
  requestAnimationFrame(() => {
    requestAnimationFrame(() => body.classList.add('motion-loaded'));
  });

  const revealTargets = [
    ...document.querySelectorAll('.temp-section, .temp-manifesto-section'),
    footer
  ].filter(Boolean);

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, {
    threshold:0.12,
    rootMargin:'0px 0px -8% 0px'
  });

  revealTargets.forEach((target) => revealObserver.observe(target));

  if (hero && heroVisual && finePointer && window.innerWidth >= 1024) {
    let heroRaf = 0;

    const setHeroMotion = (x, y) => {
      heroVisual.style.setProperty('--hero-x', `${x * 0.18}px`);
      heroVisual.style.setProperty('--hero-y', `${y * 0.15}px`);
      heroVisual.style.setProperty('--hero-back-x', `${x * 0.36}px`);
      heroVisual.style.setProperty('--hero-back-y', `${y * 0.32}px`);
      heroVisual.style.setProperty('--hero-front-x', `${x * 0.68}px`);
      heroVisual.style.setProperty('--hero-front-y', `${y * 0.58}px`);
    };

    const onMove = (event) => {
      if (heroRaf) cancelAnimationFrame(heroRaf);

      heroRaf = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 12;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
        setHeroMotion(x, y);
      });
    };

    hero.addEventListener('pointermove', onMove, { passive:true });
    hero.addEventListener('pointerleave', () => setHeroMotion(0, 0), { passive:true });
  }
})();