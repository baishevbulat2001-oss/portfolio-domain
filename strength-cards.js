const strip = document.querySelector('.h-photo-strip');
const cards = strip.querySelectorAll('button.h-photo');
function fitCard(card) {
  const box = strip.getBoundingClientRect();
  const scale = box.width / strip.offsetWidth;
  const mobile = matchMedia('(max-width: 720px)').matches;
  const height = mobile ? strip.clientHeight : 342;
  const headerBottom = document.querySelector('.h-header').getBoundingClientRect().bottom;
  const ceiling = Math.max(12, headerBottom + 8, strip.closest('.h-hero').getBoundingClientRect().top);
  const available = Math.max(1, innerHeight - ceiling - 12);
  const fitted = Math.min(height, available / scale);
  const top = box.top + (mobile ? 0 : parseFloat(getComputedStyle(card).top)) * scale;
  const position = Math.max(ceiling, Math.min(top, innerHeight - 12 - fitted * scale));
  card.style.setProperty('--open-offset', (position - top) / scale + 'px');
  card.style.setProperty('--open-height', fitted + 'px');
}
function showCard(active) {
  if (active && strip.inert) return;
  if (active) fitCard(active);
  for (const card of cards) {
    const open = card === active;
    card.toggleAttribute('data-open', open);
    card.setAttribute('aria-expanded', String(open));
  }
}
new MutationObserver(() => {
  if (strip.inert && strip.querySelector('[data-open]')) showCard(null);
}).observe(strip, {attributes: true, attributeFilter: ['inert']});
for (const card of cards) {
  card.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') showCard(card);
  });
  card.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse' && card.hasAttribute('data-open')) showCard(null);
  });
  card.addEventListener('click', event => {
    if (event.pointerType === 'mouse') showCard(card);
    else showCard(card.hasAttribute('data-open') ? null : card);
  });
  card.addEventListener('blur', () => {
    if (card.hasAttribute('data-open')) showCard(null);
  });
}
document.addEventListener('pointerdown', event => {
  if (!event.target.closest('button.h-photo')) showCard(null);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') showCard(null);
});
function refitOpenCard() {
  const card = strip.querySelector('[data-open]');
  if (card) fitCard(card);
}
addEventListener('resize', refitOpenCard);
addEventListener('scroll', refitOpenCard, {passive:true});
