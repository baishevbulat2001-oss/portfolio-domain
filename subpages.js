(() => {
  const button = document.querySelector('.h-language');
  if (!button) return;

  const setLanguage = (lang) => {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-ru][data-en]').forEach((node) => {
      node.textContent = node.dataset[lang];
    });
    button.classList.toggle('is-en', lang === 'en');
    button.setAttribute('aria-pressed', String(lang === 'en'));
    button.setAttribute('aria-label', lang === 'ru' ? 'Switch to English' : 'Переключить на русский');
    document.title = lang === 'ru' ? document.body.dataset.titleRu : document.body.dataset.titleEn;
    localStorage.setItem('portfolio-language', lang);
  };

  button.addEventListener('click', () => setLanguage(button.classList.contains('is-en') ? 'ru' : 'en'));
  setLanguage(localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'ru');

  const clock = document.querySelector('.h-contact-clock');
  if (clock) {
    const updateClock = () => {
      clock.textContent = new Intl.DateTimeFormat('ru-RU', {
        timeZone: 'Europe/Moscow',
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
      }).format(new Date());
    };
    updateClock();
    setInterval(updateClock, 1000);
  }
})();
