/* Waziristan Natural Nuts — small, dependency-free interactions. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* Subtle 3D: hero image follows the pointer a little */
  const art = document.querySelector('[data-parallax]');
  if (art && fine && !reduce) {
    const img = art.querySelector('img');
    const floats = art.querySelectorAll('.wnn-float');
    let raf = 0;
    art.closest('.wnn-hero').addEventListener('pointermove', e => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = art.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        img.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg) translateZ(10px)`;
        floats.forEach((f, i) => { f.style.translate = `${x * (14 + i * 6)}px ${y * (12 + i * 5)}px`; });
      });
    });
    art.closest('.wnn-hero').addEventListener('pointerleave', () => { img.style.transform = ''; floats.forEach(f => f.style.translate = ''); });
  }

  /* Subtle 3D: gentle tilt on product and category cards (max ~4°) */
  if (fine && !reduce) {
    document.addEventListener('pointermove', e => {
      const card = e.target.closest && e.target.closest('[data-tilt]');
      document.querySelectorAll('[data-tilt].is-tilt').forEach(c => { if (c !== card) { c.classList.remove('is-tilt'); c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); } });
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.classList.add('is-tilt');
      card.style.setProperty('--ry', (x * 7).toFixed(2) + 'deg');
      card.style.setProperty('--rx', (-y * 7).toFixed(2) + 'deg');
    }, { passive: true });
  }

  /* Tabs (accessible: arrow keys move between tabs) */
  document.querySelectorAll('[role=tablist]').forEach(list => {
    const tabs = [...list.querySelectorAll('[role=tab]')];
    const select = t => {
      tabs.forEach(b => { const on = b === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; document.getElementById(b.getAttribute('aria-controls')).hidden = !on; });
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length]; select(n); n.focus(); }
      });
    });
  });

  /* Mobile menu */
  const burger = document.querySelector('.wnn-burger'), nav = document.getElementById('wnn-mobile-nav');
  if (burger && nav) {
    const set = open => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); if (open) nav.querySelector('a,button')?.focus(); };
    burger.addEventListener('click', () => set(true));
    nav.querySelector('.wnn-mobile-close').addEventListener('click', () => { set(false); burger.focus(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); burger.focus(); } });
  }

  /* Card bag button: brief "added" state after AJAX add to cart */
  document.body.addEventListener('click', e => {
    const b = e.target.closest('.wnn-card__bag.ajax_add_to_cart');
    if (b) setTimeout(() => b.classList.add('added'), 400);
  });
})();
