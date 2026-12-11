(() => {
  const selector = 'img[alt]:not([alt=""])';
  const interactive = 'a, button, [role="button"], [aria-hidden="true"]';
  const dialog = document.createElement('dialog');
  dialog.className = 'case-lightbox';
  dialog.setAttribute('aria-labelledby', 'case-lightbox-title');
  dialog.innerHTML = `
    <button class="case-lightbox__close" type="button" autofocus>×</button>
    <figure>
      <figcaption id="case-lightbox-title"></figcaption>
      <div class="case-lightbox__viewport">
        <img alt="">
      </div>
    </figure>
    <div class="case-lightbox__controls" role="group">
      <button type="button" data-zoom="out">−</button>
      <button type="button" data-zoom="reset">100%</button>
      <button type="button" data-zoom="in">+</button>
    </div>`;

  const closeButton = dialog.querySelector('button');
  const caption = dialog.querySelector('figcaption');
  const preview = dialog.querySelector('img');
  const viewport = dialog.querySelector('.case-lightbox__viewport');
  const controls = dialog.querySelector('.case-lightbox__controls');
  const zoomOut = controls.querySelector('[data-zoom="out"]');
  const zoomReset = controls.querySelector('[data-zoom="reset"]');
  const zoomIn = controls.querySelector('[data-zoom="in"]');
  const defaultZoom = 100;
  const maxZoom = 400;
  const zoomStep = 25;
  let zoom = defaultZoom;
  let trigger;

  const isEnglish = () => document.documentElement.lang === 'en';
  const updateControls = () => {
    const ready = Boolean(preview.naturalWidth);
    zoomOut.disabled = !ready || zoom === defaultZoom;
    zoomReset.disabled = zoom === defaultZoom;
    zoomIn.disabled = !ready || zoom === maxZoom;
    zoomReset.textContent = `${zoom}%`;
    zoomReset.setAttribute('aria-label', isEnglish()
      ? `Current zoom: ${zoom}%. Reset zoom`
      : `Текущий масштаб: ${zoom}%. Сбросить масштаб`);
  };

  const renderZoom = () => {
    updateControls();
    if (!dialog.open || !preview.naturalWidth) return;
    const fitScale = Math.min(
      viewport.offsetWidth / preview.naturalWidth,
      viewport.offsetHeight / preview.naturalHeight,
      1,
    );
    preview.style.width = `${preview.naturalWidth * fitScale * zoom / 100}px`;
  };

  const changeZoom = (value) => {
    const frame = viewport.getBoundingClientRect();
    const before = preview.getBoundingClientRect();
    if (!before.width || !before.height) return;
    const centerX = frame.left + viewport.clientWidth / 2;
    const centerY = frame.top + viewport.clientHeight / 2;
    const x = (centerX - before.left) / before.width;
    const y = (centerY - before.top) / before.height;
    zoom = Math.max(defaultZoom, Math.min(maxZoom, value));
    renderZoom();
    const after = preview.getBoundingClientRect();
    viewport.scrollLeft += after.left + after.width * x - centerX;
    viewport.scrollTop += after.top + after.height * y - centerY;
  };

  const labelImages = () => {
    document.querySelectorAll(selector).forEach((image) => {
      if (!image.matches('.case-image-zoom') && image.closest(interactive)) return;
      image.classList.add('case-image-zoom');
      image.tabIndex = 0;
      image.setAttribute('role', 'button');
      image.setAttribute('aria-haspopup', 'dialog');
      image.setAttribute('aria-label', (isEnglish() ? 'Enlarge: ' : 'Увеличить: ') + image.alt);
    });
  };

  const open = (image) => {
    trigger = image;
    zoom = defaultZoom;
    caption.textContent = image.alt;
    controls.setAttribute('aria-label', isEnglish() ? 'Image zoom' : 'Масштаб изображения');
    zoomOut.setAttribute('aria-label', isEnglish() ? 'Zoom out' : 'Уменьшить');
    zoomIn.setAttribute('aria-label', isEnglish() ? 'Zoom in' : 'Увеличить');
    preview.src = image.currentSrc || image.src;
    closeButton.setAttribute('aria-label', isEnglish() ? 'Close preview' : 'Закрыть просмотр');
    dialog.showModal();
    renderZoom();
  };

  document.body.append(dialog);
  labelImages();
  window.addEventListener('portfolio:languagechange', labelImages);
  document.addEventListener('click', (event) => {
    if (event.target.matches('img.case-image-zoom')) open(event.target);
  });
  document.addEventListener('keydown', (event) => {
    if (!event.target.matches('img.case-image-zoom') || !['Enter', ' '].includes(event.key)) return;
    event.preventDefault();
    if (!event.repeat) open(event.target);
  });
  closeButton.addEventListener('click', () => dialog.close());
  zoomOut.addEventListener('click', () => changeZoom(zoom - zoomStep));
  zoomReset.addEventListener('click', () => changeZoom(defaultZoom));
  zoomIn.addEventListener('click', () => changeZoom(zoom + zoomStep));
  preview.addEventListener('load', renderZoom);
  preview.addEventListener('error', updateControls);
  window.addEventListener('resize', renderZoom);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    preview.removeAttribute('src');
    preview.style.removeProperty('width');
    trigger?.focus({ preventScroll: true });
  });
})();
