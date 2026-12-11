(() => {
  const syncLanguage = () => {
    const lang = document.documentElement.lang === 'en' ? 'en' : 'ru';
    document.querySelectorAll('.h-mobile-nav [data-ru][data-en]').forEach((node) => {
      node.textContent = node.dataset[lang];
    });
  };

  document.querySelectorAll('.h-mobile-nav').forEach((menu) => {
    const toggle = menu.querySelector('.h-mobile-menu-toggle');
    const panel = menu.querySelector('.h-mobile-menu-panel');
    const language = menu.querySelector('.h-mobile-language');
    const desktopLanguage = document.querySelector('.h-language');

    const setOpen = (open) => {
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      panel.setAttribute('aria-hidden', String(!open));
      toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    };

    toggle.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')));
    language?.addEventListener('click', (event) => {
      event.stopPropagation();
      desktopLanguage?.click();
      syncLanguage();
    });
    panel.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
    document.addEventListener('click', (event) => {
      if (!menu.contains(event.target)) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.focus();
      }
    });
    setOpen(false);
  });
  new MutationObserver(syncLanguage).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  syncLanguage();
})();
