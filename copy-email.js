(() => {
  const fallbackCopy = value => {
    const input = document.createElement('textarea');
    input.value = value;
    input.setAttribute('readonly', '');
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    input.remove();
  };

  document.querySelectorAll('[data-copy-email]').forEach(button => {
    button.addEventListener('click', async () => {
      const email = button.dataset.copyEmail;
      const label = button.querySelector('.h-copy-email-label');
      const original = label?.textContent || '';

      try {
        if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(email);
        else fallbackCopy(email);
      } catch {
        fallbackCopy(email);
      }

      if (label) {
        window.clearTimeout(button._copyResetTimeout);
        label.textContent = document.documentElement.lang === 'en' ? 'copied' : 'скопировано';
        button._copyResetTimeout = window.setTimeout(() => { label.textContent = original; }, 10000);
      }
    });
  });
})();
