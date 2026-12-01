(() => {
  'use strict';
  // Add only confirmed employment or client relationships here.
  const brands = [];
  const list = document.querySelector('#brand-list');
  if (brands.length && list) {
    brands.forEach(({name, relationship}) => {
      const item = document.createElement('article');
      item.className = 'brand-item';
      const title = document.createElement('h3');
      title.textContent = name;
      const detail = document.createElement('p');
      detail.textContent = relationship;
      item.append(title, detail);
      list.append(item);
    });
    document.querySelector('#brand-pending').hidden = true;
  }
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.replace('waiting', 'visible');
          reveal.unobserve(entry.target);
        }
      });
    }, {threshold: 0.08});
    if (!reducedMotion.matches) {
      document.querySelectorAll('.profile-grid, .section-heading, .capabilities article, .impact-grid article, .project-copy, .brand-pending, .contact-grid').forEach(el => {
        el.classList.add('reveal', 'waiting');
        reveal.observe(el);
      });
    }
  }
  const links = [...document.querySelectorAll('.nav-links a')];
  const sections = [...document.querySelectorAll('main section[id]')];
  const layers = [...document.querySelectorAll('[data-depth]')];
  let scheduled = false;
  function update() {
    scheduled = false;
    const desktop = window.innerWidth > 780;
    const marker = document.querySelector('header').getBoundingClientRect().height + 70;
    let current = sections[0];
    sections.forEach(section => {
      if (section.getBoundingClientRect().top <= marker) current = section;
    });
    links.forEach(link => {
      const active = link.hash === '#' + current.id;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    layers.forEach(el => {
      const depth = Number(el.dataset.depth);
      const movement = Math.max(-100, Math.min(100, window.scrollY * depth));
      el.style.transform = !reducedMotion.matches && desktop ? `translate3d(0, ${movement}px, 0)` : '';
    });
  }
  function schedule() {
    if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
  }
  window.addEventListener('scroll', schedule, {passive: true});
  window.addEventListener('resize', schedule);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) document.querySelectorAll('.reveal.waiting').forEach(el => el.classList.replace('waiting', 'visible'));
    schedule();
  });
  update();
})();
