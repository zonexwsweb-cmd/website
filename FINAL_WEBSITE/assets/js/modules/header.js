/**
 * header.js — Sticky header, transparent overlay, hamburger, mobile drawer
 * Phase 02: layout behaviour. Interactions finalized in Phase 03.
 */
export function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  // ── Sticky / scroll behaviour ──────────────────────────────────────────
  const isTransparent = header.classList.contains('site-header--transparent');
  let ticking = false;

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrolled = window.scrollY > 60;
        header.classList.toggle('scrolled', scrolled);
        if (isTransparent) {
          header.classList.toggle('site-header--transparent', !scrolled);
        }
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // initial run

  // ── Mobile drawer ──────────────────────────────────────────────────────
  const hamburger = document.querySelector('.hamburger-btn');
  const drawer    = document.querySelector('.nav-drawer');
  const overlay   = document.querySelector('.overlay');
  const closeBtn  = document.querySelector('.nav-drawer__close');

  function openDrawer() {
    drawer?.classList.add('is-open');
    overlay?.classList.add('is-visible');
    hamburger?.classList.add('is-open');
    hamburger?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer?.classList.remove('is-open');
    overlay?.classList.remove('is-visible');
    hamburger?.classList.remove('is-open');
    hamburger?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger?.addEventListener('click', () => {
    const isOpen = drawer?.classList.contains('is-open');
    isOpen ? closeDrawer() : openDrawer();
  });

  closeBtn?.addEventListener('click', closeDrawer);
  overlay?.addEventListener('click', closeDrawer);

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeDrawer();
  });

  // ── Mobile sub-menu toggles ───────────────────────────────────────────
  document.querySelectorAll('.nav-drawer__link[data-has-sub]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const item = link.closest('.nav-drawer__item');
      const sub  = item?.querySelector('.nav-drawer__sub');
      const icon = link.querySelector('.nav-drawer__arrow');
      if (sub) {
        sub.classList.toggle('is-open');
        icon?.classList.toggle('rotated');
      }
    });
  });

  // ── Footer mobile accordion ───────────────────────────────────────────
  document.querySelectorAll('.footer-col-title[data-toggle]').forEach(title => {
    title.addEventListener('click', () => {
      const col = title.closest('.footer-col');
      col?.classList.toggle('is-open');
    });
  });
}
