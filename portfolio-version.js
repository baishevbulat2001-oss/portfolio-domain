(() => {
  const translate = () => {
    const key = document.documentElement.lang === 'en' ? 'variantEn' : 'variantRu';
    document.querySelectorAll('[data-variant-en]').forEach(item => {
      item.textContent = item.dataset[key];
    });
  };
  translate();
  new MutationObserver(translate).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['lang'],
  });
})();

(() => {
  const career = document.getElementById('career');
  if (!career) return;
  const links = document.querySelectorAll('.h-header a[href="#top"], .h-header a[href="#career"]');
  let currentSection;
  const syncNavigation = () => {
    const section = career.getBoundingClientRect().top <= innerHeight / 3 ? '#career' : '#top';
    if (section === currentSection) return;
    currentSection = section;
    for (const link of links) {
      const active = link.hash === section;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
      if (link.closest('.h-mobile-nav-bar')) link.hidden = !active;
      if (link.closest('.h-mobile-menu-panel')) link.hidden = active;
    }
  };
  addEventListener('scroll', syncNavigation, { passive: true });
  addEventListener('resize', syncNavigation);
  addEventListener('pageshow', syncNavigation);
  syncNavigation();
})();

/* A scroll-driven liquid front, rendered as a feathered SVG mask. */
(() => {
  const hero = document.querySelector('.h-hero');
  if (!hero) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const portraits = hero.querySelector('.h-photo-strip');
  const wave = document.createElement('div');
  wave.className = 'hero-wave';
  wave.hidden = true;
  wave.setAttribute('aria-hidden', 'true');
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.style.position = 'absolute';
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = '<defs><filter id="hero-feather" x="-30%" y="-30%" width="160%" height="160%" primitiveUnits="objectBoundingBox"><feGaussianBlur stdDeviation=".006 .012"/></filter><mask id="hero-liquid" maskUnits="objectBoundingBox" maskContentUnits="objectBoundingBox" x="0" y="0" width="1" height="1"><path fill="white" filter="url(#hero-feather)"/></mask></defs>';
  hero.append(svg, wave);
  const front = svg.querySelector('path');
  let frame = 0;
  let previous = -1;
  function paint() {
    frame = 0;
    const rect = hero.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -rect.top / (rect.height * .70)));
    const lift = motion.matches ? 0 : p * Math.min(32, innerWidth * .04);
    portraits.style.translate = '0 ' + (-lift).toFixed(2) + 'px';
    wave.hidden = motion.matches || p === 0 || rect.bottom <= 0;
    const crestY = rect.top + rect.height * (1.12 - 1.44 * p - .38 * Math.sin(Math.PI * p));
    portraits.inert = !motion.matches && p > 0 && crestY <= portraits.getBoundingClientRect().bottom;
    if (wave.hidden || p === previous) return;
    previous = p;
    // The central crest rolls sideways while the two shoulders catch up.
    const swell = Math.sin(Math.PI * p);
    const y = 1.12 - 1.44 * p;
    const x = .52 + .15 * Math.sin(4.5 * p - 1);
    const crest = y - .38 * swell;
    front.setAttribute('d', [
      'M -.2 ' + (y + .04),
      'C .01 ' + (y - .22*swell) + ' .10 ' + (y + .20*swell) + ' .22 ' + (y + .08*swell),
      'S ' + (x-.17) + ' ' + (crest + .07*swell) + ' ' + x + ' ' + crest,
      'C ' + (x+.13) + ' ' + (crest-.09*swell) + ' ' + (x+.10) + ' ' + (y+.15*swell) + ' ' + (x+.23) + ' ' + (y+.08*swell),
      'S .97 ' + (y-.20*swell) + ' 1.2 ' + (y-.04),
      'V 1.6 H -.2 Z'
    ].join(' '));
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  motion.addEventListener('change', schedule);
  schedule();
})();
/* Ease discrete mouse-wheel steps; precision touchpad deltas stay native. */
(() => {
  if (!document.querySelector('.h-hero')) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0, target = 0, previous = 0;
  function cancel() {
    cancelAnimationFrame(frame);
    frame = 0;
  }
  function step(now) {
    const limit = document.documentElement.scrollHeight - innerHeight;
    target = Math.min(limit, Math.max(0, target));
    const remaining = target - scrollY;
    const fraction = 1 - Math.exp(-Math.max(1, now - previous) / 55);
    previous = now;
    const done = Math.abs(remaining) < 1;
    scrollTo({top: done ? target : scrollY + Math.sign(remaining) * Math.max(1, Math.abs(remaining) * fraction), behavior: 'instant'});
    frame = done ? 0 : requestAnimationFrame(step);
  }
  addEventListener('wheel', event => {
    if (motion.matches || event.defaultPrevented || !event.cancelable || event.ctrlKey ||
        event.shiftKey || event.deltaX || !event.deltaY ||
        (event.deltaMode === 0 && (Math.abs(event.deltaY) < 60 || !Number.isInteger(event.deltaY)))) {
      cancel();
      return;
    }
    for (const el of event.composedPath()) {
      if (el === document.body) break;
      if (el instanceof Element && el.scrollHeight > el.clientHeight &&
          /auto|scroll/.test(getComputedStyle(el).overflowY)) { cancel(); return; }
    }
    if (getComputedStyle(document.body).overflowY === 'hidden') return;
    event.preventDefault();
    if (!frame) { target = scrollY; previous = performance.now(); }
    const units = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
    target += event.deltaY * units;
    if (!frame) frame = requestAnimationFrame(step);
  }, {passive:false});
  for (const type of ['pointerdown','keydown','touchstart']) addEventListener(type, cancel, {passive:true});
  motion.addEventListener('change', cancel);
})();
