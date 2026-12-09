// Native details handles opening, closing, Enter/Space and expanded semantics.
const menu = document.querySelector('.mobile-menu');
const navigation = document.querySelector('#site-navigation');
if (menu instanceof HTMLDetailsElement && navigation) {
  const desktop = matchMedia('(min-width: 768px)');
  const syncMenuAccess = () => { navigation.inert = !desktop.matches && !menu.open; };
  menu.addEventListener('toggle', syncMenuAccess);
  syncMenuAccess();
  navigation.addEventListener('click', event => {
    if (event.target instanceof Element && event.target.closest('a')) menu.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary')?.focus();
    }
  });
  desktop.addEventListener('change', () => { menu.open = false; syncMenuAccess(); });
}

// Default HTML is visible. Only sections initially below the viewport opt in.
// An observer gives once-only playback across browsers, unlike a scroll timeline.
const motion = matchMedia('(prefers-reduced-motion: reduce)');
function initializeReveals(initialViewportEnd) {
  if (motion.matches || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    const pageOffset = scrollY;
    for (const entry of entries) {
      // Document coordinates preserve initial eligibility after a large scroll.
      if (entry.boundingClientRect.top + pageOffset < initialViewportEnd || entry.target.contains(document.activeElement)) {
        observer.unobserve(entry.target);
        continue;
      }
      if (entry.isIntersecting) {
        entry.target.classList.add('scroll-reveal');
        observer.unobserve(entry.target);
      }
    }
  });
  for (const section of document.querySelectorAll('main section:not(.home-hero)')) {
    observer.observe(section);
  }
  // Reveal focused content immediately, including navigation via anchor links.
  document.addEventListener('focusin', event => {
    if (!(event.target instanceof Element)) return;
    const section = event.target.closest('main section:not(.home-hero)');
    if (section) {
      section.classList.remove('scroll-reveal');
      observer.unobserve(section);
    }
  });
  motion.addEventListener('change', event => {
    if (!event.matches) return;
    observer.disconnect();
    document.querySelectorAll('.scroll-reveal').forEach(section => section.classList.remove('scroll-reveal'));
  });
}

// Read viewport geometry only after input, keeping layout out of initial load.
let revealsArmed = false;
const armReveals = () => {
  if (revealsArmed) return;
  revealsArmed = true;
  const initialViewportEnd = scrollY + innerHeight;
  window.addEventListener('scroll', () => initializeReveals(initialViewportEnd), { once: true, passive: true });
};
for (const type of ['wheel', 'pointerdown', 'keydown']) {
  window.addEventListener(type, armReveals, { once: true, passive: true });
}
