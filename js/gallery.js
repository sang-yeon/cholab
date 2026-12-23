(() => {
  const items = [...document.querySelectorAll('.open-post')];
  const dialog = document.querySelector('.post-viewer');
  const media = dialog.querySelector('.post-media');
  let index = 0;
  function display(i) {
    index = (i + items.length) % items.length;
    const button = items[index];
    const { id, format, kind, ratio } = button.dataset;
    const src = 'https://www.instagram.com/' + format + '/' + id + '/';
    const image = button.querySelector('img').cloneNode();
    image.loading = 'eager';
    media.replaceChildren(image);
    dialog.querySelector('.post-position').textContent = (index + 1) + ' / ' + items.length;
    dialog.querySelector('.post-text p').textContent = button.querySelector('.post-caption').textContent;
    dialog.querySelector('.post-source').href = src;
    if (kind === 'reel' || kind === 'album') {
      const frame = document.createElement('iframe');
      frame.title = image.alt;
      frame.src = src + 'embed/';
      frame.allow = 'encrypted-media; picture-in-picture; fullscreen';
      frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-presentation');
      frame.setAttribute('scrolling', 'no');
      const aspect = Number(ratio) || 1;
      const holder = document.createElement('div');
      holder.className = 'embedded-post';
      holder.style.aspectRatio = '1 / ' + aspect;
      holder.style.maxWidth = (73 / aspect) + 'dvh';
      holder.append(frame);
      media.replaceChildren(holder);
    }
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }
  items.forEach((item, i) => item.addEventListener('click', () => display(i)));
  dialog.querySelectorAll('[data-move]').forEach(b => b.addEventListener('click', () => display(index + Number(b.dataset.move))));
  dialog.querySelector('.post-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') display(index + 1);
    if (e.key === 'ArrowLeft') display(index - 1);
  });
  dialog.addEventListener('close', () => media.replaceChildren());
})();
