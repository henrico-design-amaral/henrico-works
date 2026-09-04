(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  const body = document.body;
  const root = document.documentElement;
  const header = document.querySelector('.temp-header');
  const mobileNav = document.querySelector('.temp-mobile-nav');
  const footer = document.querySelector('.temp-footer');

  if (!body) return;

  /*
   * Tonal flow — henrico.works
   * One continuous warm ramp from Pearl to Root.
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
    #camadas .temp-project-detail p{color:#332A23}

    #camadas .temp-label,
    #camadas .temp-state{color:#543A25}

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
    .temp-method-section .temp-method-icon{color:#2F241D}

    .temp-method-section .temp-method-icon{border-color:rgba(47,36,29,.44)}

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

  /*
   * Interaction layer — purposeful motion only.
   * Motion clarifies hierarchy, location, sequence and available actions.
   */
  const interactionStyle = document.createElement('style');
  interactionStyle.id = 'temp-interaction-system';
  interactionStyle.textContent = `
    :root{--page-progress:0}

    #atuacao,#camadas,#metodo,#contato{scroll-margin-top:calc(var(--header-h) + 16px)}

    .temp-header::after{
      content:"";
      position:absolute;
      left:0;
      right:0;
      bottom:-1px;
      height:1px;
      background:var(--sand-deep);
      transform:scaleX(var(--page-progress));
      transform-origin:left;
      pointer-events:none;
      opacity:.74;
    }

    .temp-nav a.is-active{color:var(--sand-deep)}
    .temp-nav a.is-active::after{right:0}
    .temp-mobile-nav nav a.is-active{color:var(--sand-deep)}
    .temp-mobile-nav summary span{display:inline-block;transition:transform var(--motion-base) var(--ease)}
    .temp-mobile-nav[open] summary span{transform:rotate(45deg)}

    .temp-mini-head h2,
    #camadas .temp-layers-head .temp-label{
      position:relative;
      display:inline-flex;
      align-items:center;
      gap:12px;
    }
    .temp-mini-head h2::after,
    #camadas .temp-layers-head .temp-label::after{
      content:"";
      width:42px;
      height:1px;
      background:currentColor;
      transform:scaleX(0);
      transform-origin:left;
      opacity:.55;
      transition:transform 560ms var(--ease) 120ms;
    }
    .is-visible .temp-mini-head h2::after,
    #camadas.is-visible .temp-layers-head .temp-label::after{transform:scaleX(1)}

    .temp-practice article{position:relative;overflow:hidden}
    .temp-practice article::before{
      content:"";
      position:absolute;
      left:0;
      top:0;
      width:52px;
      height:1px;
      background:var(--sand-deep);
      transform:scaleX(0);
      transform-origin:left;
      transition:transform var(--motion-base) var(--ease),width var(--motion-base) var(--ease);
    }
    .temp-practice h3,
    .temp-practice p{transition:transform var(--motion-base) var(--ease),color var(--motion-base) var(--ease)}

    .temp-project-title,
    .temp-project-detail>div{
      transition:transform var(--motion-base) var(--ease),opacity var(--motion-base) var(--ease);
    }
    .temp-project:focus-within{background:rgba(201,184,159,.085)}
    .temp-project:focus-within::before{transform:scaleY(1)}
    .temp-project:focus-within .temp-project-title{transform:translateX(4px)}

    .temp-method-flow{position:relative;border-top-color:transparent}
    .temp-method-flow::before,
    .temp-method-flow::after{
      content:"";
      position:absolute;
      left:0;
      right:0;
      top:0;
      height:1px;
      pointer-events:none;
    }
    .temp-method-flow::before{background:rgba(47,36,29,.28)}
    .temp-method-flow::after{
      background:rgba(84,58,37,.80);
      transform:scaleX(0);
      transform-origin:left;
      transition:transform 920ms var(--ease) 120ms;
    }
    #metodo.is-visible .temp-method-flow::after{transform:scaleX(1)}

    .motion-ready .temp-footer-links .temp-footer-link,
    .motion-ready .temp-footer-bottom>*{
      opacity:0;
      transform:translateY(14px);
    }
    .motion-ready .temp-footer.is-visible .temp-footer-links .temp-footer-link,
    .motion-ready .temp-footer.is-visible .temp-footer-bottom>*{
      opacity:1;
      transform:none;
      transition:opacity var(--motion-slow) var(--ease),transform var(--motion-slow) var(--ease);
    }
    .motion-ready .temp-footer.is-visible .temp-footer-links .temp-footer-link:nth-child(1){transition-delay:70ms}
    .motion-ready .temp-footer.is-visible .temp-footer-links .temp-footer-link:nth-child(2){transition-delay:120ms}
    .motion-ready .temp-footer.is-visible .temp-footer-links .temp-footer-link:nth-child(3){transition-delay:170ms}
    .motion-ready .temp-footer.is-visible .temp-footer-links .temp-footer-link:nth-child(4){transition-delay:220ms}
    .motion-ready .temp-footer.is-visible .temp-footer-links .temp-footer-link:nth-child(5){transition-delay:270ms}
    .motion-ready .temp-footer.is-visible .temp-footer-bottom>*{transition-delay:320ms}

    @media(hover:hover) and (pointer:fine){
      .temp-practice article:hover::before{transform:scaleX(1);width:76px}
      .temp-practice article:hover h3{transform:translateX(3px)}
      .temp-practice article:hover p{transform:translateX(2px)}

      .temp-project:hover .temp-project-title{transform:translateX(4px)}
      .temp-project:hover .temp-project-detail>div:nth-child(1){transform:translateY(-2px)}
      .temp-project:hover .temp-project-detail>div:nth-child(2){transform:translateY(-2px);transition-delay:25ms}
      .temp-project:hover .temp-project-detail>div:nth-child(3){transform:translateY(-2px);transition-delay:50ms}
      .temp-project:hover .temp-project-detail>div:nth-child(4){transform:translateY(-2px);transition-delay:75ms}

      .temp-footer-link:focus-visible{transform:translateY(-2px)}
    }

    @media(max-width:1023px){
      #atuacao,#camadas,#metodo,#contato{scroll-margin-top:calc(var(--header-h-mobile) + 12px)}
      .temp-method-flow::after{display:none}
    }

    @media(prefers-reduced-motion:reduce){
      .temp-header::after{transition:none}
      .temp-mini-head h2::after,
      #camadas .temp-layers-head .temp-label::after,
      .temp-method-flow::after{transition:none;transform:scaleX(1)}
      .motion-ready .temp-footer-links .temp-footer-link,
      .motion-ready .temp-footer-bottom>*{opacity:1!important;transform:none!important}
    }
  `;
  document.head.appendChild(interactionStyle);

  if (footer) footer.id = 'contato';

  const navLinks = [...document.querySelectorAll('.temp-nav a[href^="#"], .temp-mobile-nav nav a[href^="#"]')];

  const setActiveNav = (id) => {
    navLinks.forEach((link) => {
      const active = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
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
    });
  };

  syncViewport();
  window.addEventListener('scroll', syncViewport, { passive: true });
  window.addEventListener('resize', syncViewport, { passive: true });

  mobileNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mobileNav.removeAttribute('open'));
  });

  const trackedSections = ['atuacao','camadas','metodo','contato']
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

  if (reduce) return;

  body.classList.add('motion-ready');
  requestAnimationFrame(() => requestAnimationFrame(() => body.classList.add('motion-loaded')));

  const targets = [
    ...document.querySelectorAll('.temp-section'),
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

  targets.forEach((target) => revealObserver.observe(target));

  /* Hero motion remains deliberately restrained until the identity cards are
     separated from the background asset into their own stage. */
  const hero = document.querySelector('.temp-hero');
  if (hero && finePointer && window.innerWidth >= 1024) {
    let heroRaf = 0;

    const onMove = (event) => {
      if (heroRaf) cancelAnimationFrame(heroRaf);
      heroRaf = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 4;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 3;
        hero.style.backgroundPosition = `calc(50% + ${x}px) calc(50% + ${y}px)`;
      });
    };

    const onLeave = () => {
      hero.style.backgroundPosition = 'center center';
    };

    hero.addEventListener('pointermove', onMove, { passive:true });
    hero.addEventListener('pointerleave', onLeave, { passive:true });
  }
})();