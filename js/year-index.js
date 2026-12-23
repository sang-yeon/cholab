(() => {
  const index = document.querySelector('.year-index');
  if (!index) return;
  const entries = Array.from(index.querySelectorAll('a[href^="#"]'), link => ({
    link, heading: document.getElementById(link.hash.slice(1))
  })).filter(entry => entry.heading);
  if (!entries.length) return;

  let current;
  function syncYear() {
    const top = parseFloat(getComputedStyle(index).top);
    let next = entries[0];
    for (const entry of entries) {
      if (entry.heading.getBoundingClientRect().top > top + 12) break;
      next = entry;
    }
    // The final headings may share a scroll position on tall screens.
    if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
      next = entries.find(({ link, heading }) =>
        link.hash === location.hash && heading.getBoundingClientRect().top >= top - 2
      ) || entries[entries.length - 1];
    }
    if (current === next) return;
    if (current) current.link.removeAttribute('aria-current');
    current = next;
    current.link.setAttribute('aria-current', 'location');
    const {offsetTop, offsetHeight} = current.link;
    if (offsetTop < index.scrollTop || offsetTop + offsetHeight > index.scrollTop + index.clientHeight) {
      index.scrollTop = offsetTop - (index.clientHeight - offsetHeight) / 2;
    }
  }
  for (const event of ['scroll', 'resize', 'hashchange', 'load', 'pageshow']) {
    window.addEventListener(event, syncYear, { passive: true });
  }
  syncYear();
})();
