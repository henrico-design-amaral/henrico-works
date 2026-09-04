(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const body = document.body;
  const header = document.querySelector('.temp-header');
  const mobileNav = document.querySelector('.temp-mobile-nav');
  const footer = document.querySelector('.temp-footer');

  if (!body) return;

  /*
   * Tonal flow — henrico.works
   * One continuous warm ramp from Pearl to Root.
   * Each section starts exactly where the previous one ends.
   * The middle now carries more chromatic weight and the final darkening is
   * distributed across a longer range, avoiding the previous cliff at footer.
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
      height:22%;
      z-index:0;
      pointer-events:none;
      background:linear-gradient(180deg,
        rgba(248,244,238,0) 0%,
        rgba(247,242,235,.28) 42%,
        rgba(246,241,234,.66) 72%,
        #F7F2EB 100%);
    }

    .temp-practice-section{
      background:linear-gradient(180deg,
        #F7F2EB 0%,
        #F3ECE4 28%,
        #EEE5DB 58%,
        #E8DED2 100%);
    }

    .temp-layers{
      background:linear-gradient(180deg,
        #E8DED2 0%,
        #E1D3C5 18%,
        #D8C7B6 38%,
        #CEB9A5 58%,
        #C3AA93 79%,
        #B59A82 100%);
    }

    #camadas .temp-layers-head>p,
    #camadas .temp-project-title p,
    #camadas .temp-project-detail p{
      color:#332A23;
    }

    #camadas .temp-label,
    #camadas .temp-state{
      color:#543A25;
    }

    .temp-method-section{
      background:linear-gradient(180deg,
        #B59A82 0%,
        #AE927A 24%,
        #A58870 48%,
        #9B7E68 72%,
        #927661 100%);
    }

    .temp-method-section .temp-label,
    .temp-method-section .temp-method-flow p,
    .temp-method-section .temp-method-icon{
      color:#2F241D;
    }

    .temp-method-section .temp-method-flow{
      border-top-color:rgba(47,36,29,.36);
    }

    .temp-method-section .temp-method-icon{
      border-color:rgba(47,36,29,.44);
    }

    body .temp-footer{
      padding-top:112px;
      border-top:0;
      background:linear-gradient(180deg,
        #927661 0%,
        #8A6E5B 9%,
        #816552 18%,
        #775C4B 28%,
        #6D5344 38%,
        #624A3D 48%,
        #574137 58%,
        #4C382F 68%,
        #413029 78%,
        #372821 88%,
        #2D211C 100%);
    }

    @media(max-width:767px){
      body .temp-footer{padding-top:84px}
      .temp-hero::after{height:18%}
    }
  `;
  document.head.appendChild(toneStyle);

  if (footer) footer.id = 'contato';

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