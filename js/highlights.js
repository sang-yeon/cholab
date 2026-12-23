(() => {
  const root = document.querySelector('.highlights');
  if (!root) return;
  const slides = [...root.querySelectorAll('[data-slide]')];
  const selectors = [...root.querySelectorAll('[data-select]')];
  const toggle = root.querySelector('.play-toggle');
  const stage = root.querySelector('.highlight-stage');
  const photos = slides.filter(s => s.dataset.slide === 'Campus');
  const stories = slides.filter(s => s.dataset.slide !== 'Campus');
  // Alternate campus photos and live stories, cycling both sets independently.
  const order = [];
  for (let i = 0; i < photos.length * stories.length; ++i)
    order.push(photos[i % photos.length], stories[i % stories.length]);
  let current = 0;
  let timer;
  let playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function schedule() {
    clearTimeout(timer);
    toggle.textContent = playing ? 'Ⅱ' : '▶';
    toggle.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
    if (playing && !document.hidden && !stage.contains(document.activeElement)) {
      timer = setTimeout(() => show(current + 1), order[current].dataset.slide === 'Campus' ? 4000 : 7500);
    }
  }
  function show(index) {
    current = (index + order.length) % order.length;
    const active = order[current];
    slides.forEach(slide => {
      slide.classList.toggle('is-visible', slide === active);
      slide.inert = slide !== active;
      slide.setAttribute('aria-hidden', String(slide !== active));
    });
    selectors.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.select === active.dataset.slide)));
    schedule();
  }
  selectors.forEach(button => button.addEventListener('click', () => {
    let next = current;
    do { next = (next + 1) % order.length; } while (order[next].dataset.slide !== button.dataset.select);
    playing = false;
    show(next);
  }));
  root.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => {
    playing = false;
    show(current + Number(button.dataset.step));
  }));
  toggle.addEventListener('click', () => { playing = !playing; schedule(); });
  stage.addEventListener('focusin', () => { playing = false; schedule(); });
  document.addEventListener('visibilitychange', schedule);
  show(0);
})();
