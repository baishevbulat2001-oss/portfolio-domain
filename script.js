const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

const editorialRevealTargets = document.querySelectorAll('.portfolio-v3 .reveal-home');
if (editorialRevealTargets.length) {
  if (reduced) editorialRevealTargets.forEach(element => element.classList.add('in'));
  else {
    const editorialObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          editorialObserver.unobserve(entry.target);
        }
      });
    }, { threshold: .08 });
    editorialRevealTargets.forEach(element => editorialObserver.observe(element));
  }
}

const editorialHeader = document.querySelector('.editorial-header');
if (editorialHeader) {
  let editorialLastScroll = scrollY;
  let editorialTicking = false;
  const updateEditorialHeader = () => {
    const current = scrollY;
    editorialHeader.classList.toggle('is-hidden', current > editorialLastScroll && current > 140);
    editorialLastScroll = current;
    editorialTicking = false;
  };
  addEventListener('scroll', () => {
    if (!editorialTicking) {
      requestAnimationFrame(updateEditorialHeader);
      editorialTicking = true;
    }
  }, { passive: true });
}
const cyberlyRevealTargets = document.querySelectorAll([
  '.cyberly-case-v2 .cyberly-hero-stage',
  '.cyberly-case-v2 .cyberly-hero__copy',
  '.cyberly-case-v2 .case-section__header',
  '.cyberly-case-v2 .editorial-copy',
  '.cyberly-case-v2 .product-intro-gallery',
  '.cyberly-case-v2 .future-media-grid',
  '.cyberly-case-v2 .solution-chapter',
  '.cyberly-case-v2 .result-stage',
  '.cyberly-case-v2 .case-disclaimer'
].join(','));
cyberlyRevealTargets.forEach(el => el.classList.add('reveal'));
const items = document.querySelectorAll('.reveal');
if (reduced) items.forEach(el => el.classList.add('in'));
else {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  items.forEach(el => observer.observe(el));
}

const progress = document.querySelector('.case-progress');
if (progress) {
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = `${max > 0 ? scrollY / max * 100 : 0}%`;
  };
  addEventListener('scroll', update, { passive: true });
  update();
}

const homeHeader = document.querySelector('.home-header');
if (homeHeader) {
  let lastScrollY = scrollY;
  let headerTicking = false;
  const updateHomeHeader = () => {
    const currentScrollY = scrollY;
    homeHeader.classList.toggle('is-scrolled', currentScrollY > 24);

    if (currentScrollY <= 24) homeHeader.classList.remove('is-hidden');
    else if (Math.abs(currentScrollY - lastScrollY) >= 6) {
      homeHeader.classList.toggle('is-hidden', currentScrollY > lastScrollY);
    }

    lastScrollY = currentScrollY;
    headerTicking = false;
  };
  addEventListener('scroll', () => {
    if (!headerTicking) {
      requestAnimationFrame(updateHomeHeader);
      headerTicking = true;
    }
  }, { passive: true });
  updateHomeHeader();
}

const caseHeader = document.querySelector('.case-topbar');
if (caseHeader) {
  let lastCaseScrollY = scrollY;
  let caseHeaderTicking = false;
  const updateCaseHeader = () => {
    const currentScrollY = scrollY;

    if (currentScrollY <= 24) caseHeader.classList.remove('is-hidden');
    else if (Math.abs(currentScrollY - lastCaseScrollY) >= 6) {
      caseHeader.classList.toggle('is-hidden', currentScrollY > lastCaseScrollY);
    }

    lastCaseScrollY = currentScrollY;
    caseHeaderTicking = false;
  };
  addEventListener('scroll', () => {
    if (!caseHeaderTicking) {
      requestAnimationFrame(updateCaseHeader);
      caseHeaderTicking = true;
    }
  }, { passive: true });
  updateCaseHeader();
}

const casePage = document.querySelector('.case-figma-page');
if (casePage) {
  const shortWords = /(^|[\s(\[«„"])(а|без|в|во|для|до|за|из|и|к|ко|на|над|не|но|о|об|от|по|под|при|про|с|со|у|через) +(?=\S)/giu;
  const textNodes = document.createTreeWalker(casePage, NodeFilter.SHOW_TEXT);
  let textNode;
  while ((textNode = textNodes.nextNode())) {
    if (!textNode.parentElement?.closest('script, style, noscript')) {
      textNode.nodeValue = textNode.nodeValue.replace(shortWords, '$1$2\u00A0');
    }
  }
}

const caseSections = Array.from(document.querySelectorAll('[data-case-section]'));
const caseSectionLinks = Array.from(document.querySelectorAll('.case-story-nav a'));
if (caseSections.length && caseSectionLinks.length) {
  let sectionNavTicking = false;
  const updateCaseSectionNav = () => {
    const marker = innerHeight * .52;
    let activeSection = caseSections[0];

    caseSections.forEach(section => {
      if (section.getBoundingClientRect().top <= marker) activeSection = section;
    });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) {
      activeSection = caseSections[caseSections.length - 1];
    }

    caseSectionLinks.forEach(link => {
      link.classList.toggle('is-active', link.hash === `#${activeSection.id}`);
    });
    sectionNavTicking = false;
  };

  addEventListener('scroll', () => {
    if (!sectionNavTicking) {
      requestAnimationFrame(updateCaseSectionNav);
      sectionNavTicking = true;
    }
  }, { passive: true });
  addEventListener('resize', updateCaseSectionNav);
  updateCaseSectionNav();
}

const caseCoverTargets = [
  ...Array.from(document.querySelectorAll('.h-work-media'), cover => ({
    cover,
    label: () => document.documentElement.lang === 'en' ? (cover.dataset.cursorEn || 'open case') : (cover.dataset.cursorRu || 'Открыть кейс'),
  })),
  ...Array.from(document.querySelectorAll('.cyberly-group .home-case-media'), cover => ({ cover, label: 'Открыть кейс' })),
  ...Array.from(document.querySelectorAll('.system-home-case .home-case-media'), cover => ({ cover, label: 'Кейс готовится' }))
];
if (caseCoverTargets.length && matchMedia('(pointer: fine)').matches) {
  const statusCursor = document.createElement('div');
  statusCursor.className = 'case-status-cursor';
  statusCursor.setAttribute('aria-hidden', 'true');
  document.body.append(statusCursor);
  document.documentElement.classList.add('has-case-status-cursor');

  let pointerX = 0;
  let pointerY = 0;
  let cursorFrame = 0;
  let activeCover = null;
  const renderStatusCursor = () => {
    if (!activeCover) {
      cursorFrame = 0;
      return;
    }

    const coverRect = activeCover.getBoundingClientRect();
    const cursorHalfWidth = statusCursor.offsetWidth / 2;
    const cursorHalfHeight = statusCursor.offsetHeight / 2;
    const isInsideCover = pointerX >= coverRect.left && pointerX <= coverRect.right
      && pointerY >= coverRect.top && pointerY <= coverRect.bottom;

    if (!isInsideCover) {
      statusCursor.classList.remove('is-visible');
      activeCover = null;
      cursorFrame = 0;
      return;
    }

    statusCursor.style.left = `${Math.min(Math.max(pointerX, coverRect.left + cursorHalfWidth), coverRect.right - cursorHalfWidth)}px`;
    statusCursor.style.top = `${Math.min(Math.max(pointerY, coverRect.top + cursorHalfHeight), coverRect.bottom - cursorHalfHeight)}px`;
    cursorFrame = 0;
  };
  const moveStatusCursor = event => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (!cursorFrame) cursorFrame = requestAnimationFrame(renderStatusCursor);
  };
  const showStatusCursor = (event, label) => {
    activeCover = event.currentTarget;
    statusCursor.textContent = typeof label === 'function' ? label() : label;
    moveStatusCursor(event);
    statusCursor.classList.add('is-visible');
  };
  const hideStatusCursor = () => {
    activeCover = null;
    statusCursor.classList.remove('is-visible');
  };

  caseCoverTargets.forEach(({ cover, label }) => {
    cover.classList.add('has-status-cursor-target');
    cover.addEventListener('pointerenter', event => showStatusCursor(event, label));
    cover.addEventListener('pointermove', moveStatusCursor);
    cover.addEventListener('pointerleave', hideStatusCursor);
    cover.addEventListener('pointercancel', hideStatusCursor);
  });
  addEventListener('scroll', () => {
    if (activeCover && !cursorFrame) cursorFrame = requestAnimationFrame(renderStatusCursor);
  }, { passive: true });
  addEventListener('blur', hideStatusCursor);
}
