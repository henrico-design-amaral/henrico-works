(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const body = document.body;
  const header = document.querySelector('.temp-header');
  const mobileNav = document.querySelector('.temp-mobile-nav');

  if (!body) return;

  const syncHeader = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 12);
  };

  syncHeader();
  window.addEventListener('scroll', syncHeader, { passive: true });

  mobileNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mobileNav.removeAttribute('open'));
  });

  if (reduce) return;

  body.classList.add('motion-ready');
  requestAnimationFrame(() => requestAnimationFrame(() => body.classList.add('motion-loaded')));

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
    threshold: 0.12,
    rootMargin: '0px 0px -8% 0px'
  });

  targets.forEach((target) => observer.observe(target));

  const hero = document.querySelector('.temp-hero');
  const finePointer = window.matchMedia('(hover:hover) and (pointer:fine)').matches;

  if (hero && finePointer && window.innerWidth >= 1024) {
    let raf = 0;

    const onMove = (event) => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 6;
        hero.style.backgroundPosition = `calc(50% + ${x}px) calc(50% + ${y}px)`;
      });
    };

    const onLeave = () => {
      hero.style.backgroundPosition = 'center center';
    };

    hero.addEventListener('pointermove', onMove, { passive: true });
    hero.addEventListener('pointerleave', onLeave, { passive: true });
  }
})();