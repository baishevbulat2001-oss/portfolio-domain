function initializeSystemMotion() {
  const cover = document.querySelector('[data-system-motion]');
  if (!cover) return;
  const media = cover.parentElement;
  if (media.dataset.motionInitialized) return;
  media.dataset.motionInitialized = "true";
  const display = document.createElement('div');
  display.className = 'system-motion-display';
  display.setAttribute('aria-hidden', 'true');
  display.innerHTML = `
    <div class="system-motion-screen">
      <img src="assets/system-motion/tab-today.webp" alt="" style="--phase:0">
      <img src="assets/system-motion/tab-year.webp" alt="" style="--phase:-.75">
      <img src="assets/system-motion/tab-plans.webp" alt="" style="--phase:-.5">
      <img src="assets/system-motion/tab-profile.webp" alt="" style="--phase:-.25">
    </div>
    <div class="system-motion-nav">
      <span class="system-motion-tab" style="--phase:0"><svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="m7 9 1.4 1.4L11 7.8M13.8 9h3.3M7 15l1.4 1.4L11 13.8M13.8 15h3.3"/></svg><span>Трекер</span></span>
      <span class="system-motion-tab" style="--phase:-.75"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.35" fill="currentColor"/></svg><span>Фокус</span></span>
      <span class="system-motion-tab" style="--phase:-.5"><svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15.5" rx="3.5"/><path d="M7.5 3.5v3M16.5 3.5v3M3.8 9h16.4M8 12.7h.01M12 12.7h.01M16 12.7h.01M8 16.5h.01M12 16.5h.01"/></svg><span>Планерки</span></span>
      <span class="system-motion-tab" style="--phase:-.25"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M5.7 20c.45-4 2.6-6 6.3-6s5.85 2 6.3 6"/></svg><span>Профиль</span></span>
    </div>`;

  Promise.all([cover, ...display.querySelectorAll('img')].map(image => image.decode()))
    .then(() => {
      media.classList.add('system-motion-media');
      media.append(display);
    })
    .catch(() => { /* Keep showing the original cover if an animation asset fails to load. */ });
}
initializeSystemMotion();
window.addEventListener("portfolio:languagechange", initializeSystemMotion);
