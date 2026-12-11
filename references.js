for (const trigger of document.querySelectorAll('.ref-pill')) {
  const dialog = document.getElementById(trigger.getAttribute('aria-controls'));
  trigger.addEventListener('pointerdown', () => trigger.classList.add('ref-pill--pointer'));

  trigger.addEventListener('click', () => dialog.showModal());

  document.addEventListener('keydown', () => trigger.classList.remove('ref-pill--pointer'));
}
for (const dialog of document.querySelectorAll('dialog.ref-note')) {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) {
      dialog.close();
    }
  });
}
