const updateCasePage = () => {
  const sections = [...document.querySelectorAll('[data-case-section]')];
  const links = [...document.querySelectorAll('.ce-toc a')];
  let active = sections[0];
  sections.forEach(section => {
    if (section.getBoundingClientRect().top <= innerHeight * .48) active = section;
  });
  links.forEach(link => link.classList.toggle('is-active', active && link.hash === `#${active.id}`));
};

addEventListener('scroll', updateCasePage, { passive: true });
addEventListener('resize', updateCasePage);
addEventListener('portfolio:languagechange', updateCasePage);
updateCasePage();
