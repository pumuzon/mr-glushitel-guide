(() => {
  'use strict';

  const tocLinks = document.querySelectorAll('.toc__item');
  if (!tocLinks.length) return;

  const linkByTarget = new Map();
  tocLinks.forEach((link) => {
    const id = link.getAttribute('href')?.slice(1);
    if (id) linkByTarget.set(id, link);
  });

  const slides = document.querySelectorAll('.slide[id]');
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        linkByTarget.forEach((link) => link.classList.remove('is-active'));
        const activeLink = linkByTarget.get(id);
        if (activeLink) activeLink.classList.add('is-active');
      });
    },
    { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
  );

  slides.forEach((slide) => observer.observe(slide));
})();
