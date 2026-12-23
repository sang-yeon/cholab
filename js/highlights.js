(() => {
  const root = document.querySelector('.highlights');
  if (!root) return;
  const selectors = [...root.querySelectorAll('[data-select]')];
  const toggle = root.querySelector('.play-toggle');
  const stage = root.querySelector('.highlight-stage');
  const photos = [...stage.querySelectorAll('[data-slide="Campus"]')];
  // Inert templates keep archive images out of the page and off the network.
  const candidates = root.querySelector('.story-candidates').content;
  const calendar = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Chicago', year: 'numeric', month: 'numeric', day: 'numeric'
  });

  function selectStories(now) {
    const [month, day, year] = calendar.format(now).split('/').map(Number);
    const today = year * 10000 + month * 100 + day;
    // News dates are MM.DD.YYYY or MM.YYYY. Keep every item in the
    // most recent nonempty month, even across gaps and year boundaries.
    const news = [...candidates.querySelectorAll('[data-date]')].map(slide => {
      const parts = slide.dataset.date.split('.').map(Number);
      const y = parts.pop();
      const [m, d = 1] = parts;
      const period = y * 100 + m;
      return { slide, period, date: period * 100 + d };
    }).filter(item => item.date <= today).sort((a, b) => b.date - a.date);
    const monthly = news.filter(item => item.period === news[0].period);

    // Publications roll over independently of news. Preserve editorial order.
    const papers = [...candidates.querySelectorAll('[data-year]')];
    const years = papers.map(p => Number(p.dataset.year)).filter(y => y > 0 && y <= year);
    const newestYear = Math.max(...years);
    const publications = papers.filter(p => Number(p.dataset.year) === newestYear);
    const stories = [];
    for (let i = 0; i < Math.max(monthly.length, publications.length); ++i) {
      if (monthly[i]) stories.push(monthly[i].slide);
      if (publications[i]) stories.push(publications[i]);
    }
    return stories;
  }

  const stories = selectStories(new Date());
  stage.append(...stories);
  const slides = [...photos, ...stories];
  for (const button of selectors) {
    button.hidden = !slides.some(s => s.dataset.slide === button.dataset.select);
  }
  // Alternate campus photos and stories. A category can also be empty.
  const order = [];
  for (let i = 0; i < photos.length * stories.length; ++i)
    order.push(photos[i % photos.length], stories[i % stories.length]);
  if (!order.length) order.push(...slides);
  if (!order.length) return;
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
    if (button.hidden) return;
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
