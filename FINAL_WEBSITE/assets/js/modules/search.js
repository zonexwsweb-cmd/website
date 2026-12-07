/**
 * search.js — Search modal open/close + client-side product search
 */
export function initSearch() {
  const modal      = document.querySelector('.search-modal');
  const overlay    = document.querySelector('.search-modal__backdrop');
  const openBtns   = document.querySelectorAll('[data-search-open]');
  const closeBtns  = document.querySelectorAll('[data-search-close]');
  const input      = document.querySelector('.search-modal .search-input');

  if (!modal) return;

  function open() {
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => input?.focus(), 100);
  }

  function close() {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  openBtns.forEach(btn => btn.addEventListener('click', open));
  closeBtns.forEach(btn => btn.addEventListener('click', close));
  overlay?.addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  // ── Client-side search (Phase 02 static preview) ──────────────────────
  const searchForm = modal.querySelector('form');
  searchForm?.addEventListener('submit', e => {
    e.preventDefault();
    const q = input?.value.trim();
    if (q) window.location.href = `search.html?q=${encodeURIComponent(q)}`;
  });
}
