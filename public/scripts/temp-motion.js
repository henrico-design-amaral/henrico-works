(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const body = document.body;

  if (!body || reduce) return;

  body.classList.add('motion-ready');
  requestAnimationFrame(() => {
    requestAnimationFrame(() => body.classList.add('motion-loaded'));
  });

  const targets = [
    ...document.querySelectorAll('.temp-section'),
    document.querySelector('.temp-contact'),
    document.querySelector('.temp-footer')
  ].filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, {
    root: null,
    threshold: 0.12,
    rootMargin: '0px 0px -8% 0px'
  });

  targets.forEach((target) => observer.observe(target));

  const hero = document.querySelector('.temp-hero');
  if (hero && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    let raf = 0;
    const onMove = (event) => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        hero.style.setProperty('--hero-x', `${x * 4}px`);
        hero.style.setProperty('--hero-y', `${y * 3}px`);
      });
    };
    const onLeave = () => {
      hero.style.setProperty('--hero-x', '0px');
      hero.style.setProperty('--hero-y', '0px');
    };
    hero.addEventListener('pointermove', onMove, { passive: true });
    hero.addEventListener('pointerleave', onLeave, { passive: true });
  }
})();