(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const body = document.body;
  const header = document.querySelector('.temp-header');
  const mobileNav = document.querySelector('.temp-mobile-nav');
  const contact = document.querySelector('.temp-contact');
  const footer = document.querySelector('.temp-footer');

  if (!body) return;

  /*
   * Tonal flow — henrico.works
   * The page now progresses continuously from Pearl to the dark root tones.
   * Section endpoints match exactly so there is no abrupt chromatic cut.
   */
  const toneStyle = document.createElement('style');
  toneStyle.id = 'temp-tone-flow';
  toneStyle.textContent = `
    .temp-hero::after{
      content:"";
      position:absolute;
      left:0;
      right:0;
      bottom:0;
      height:18%;
      z-index:0;
      pointer-events:none;
      background:linear-gradient(180deg,rgba(248,244,238,0) 0%,rgba(248,244,238,.42) 58%,#F8F4EE 100%);
    }

    .temp-practice-section{
      background:linear-gradient(180deg,#F8F4EE 0%,#F5F0EA 46%,#F2EFE9 100%);
    }

    .temp-layers{
      background:linear-gradient(180deg,#F2EFE9 0%,#E8E0D6 30%,#DCCFC0 62%,#C9B89F 100%);
    }

    #camadas .temp-layers-head>p,
    #camadas .temp-project-title p,
    #camadas .temp-project-detail p{
      color:#3A3028;
    }

    #camadas .temp-label,
    #camadas .temp-state{
      color:#5A3E25;
    }

    .temp-method-section{
      background:linear-gradient(180deg,#C9B89F 0%,#C3B096 38%,#BFA98E 68%,#B39B80 100%);
    }

    .temp-method-section .temp-label,
    .temp-method-section .temp-method-flow p,
    .temp-method-section .temp-method-icon{
      color:#3A3028;
    }

    .temp-method-section .temp-method-flow{
      border-top-color:rgba(58,48,40,.34);
    }

    .temp-method-section .temp-method-icon{
      border-color:rgba(58,48,40,.42);
    }

    body .temp-footer{
      padding-top:96px;
      border-top:0;
      background:linear-gradient(180deg,
        #B39B80 0%,
        #806C5B 12%,
        #6B5545 24%,
        #4C3B30 42%,
        #2F241D 62%,
        #211A14 80%,
        #17120E 100%);
    }

    @media(max-width:767px){
      body .temp-footer{padding-top:72px}
      .temp-hero::after{height:14%}
    }
  `;
  document.head.appendChild(toneStyle);

  /* The footer now owns contact; the standalone contact block is redundant. */
  if (footer) footer.id = 'contato';
  contact?.remove();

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
    footer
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