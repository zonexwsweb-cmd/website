/**
 * ui.js — General UI: tabs, FAQ accordion, slideshow, announcement bar,
 *          lazy images, sticky ATC, wishlist toggle, age gate
 */

// ── Slideshow ───────────────────────────────────────────────────────────
export function initSlideshow() {
  const slideshows = document.querySelectorAll('.hero-slideshow[data-slideshow]');
  slideshows.forEach(show => {
    const track  = show.querySelector('.slideshow-track');
    const slides = show.querySelectorAll('.slide');
    const dots   = show.querySelectorAll('.slideshow-dot');
    const prevBtn = show.querySelector('.slideshow-arrow--prev');
    const nextBtn = show.querySelector('.slideshow-arrow--next');
    if (!track || slides.length < 2) return;

    let current = 0;
    let timer;

    function goTo(n) {
      slides[current].setAttribute('aria-hidden', 'true');
      dots[current]?.classList.remove('active');
      dots[current]?.setAttribute('aria-current', 'false');
      current = (n + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      slides[current].removeAttribute('aria-hidden');
      dots[current]?.classList.add('active');
      dots[current]?.setAttribute('aria-current', 'true');
    }

    function startAuto() {
      const delay = parseInt(show.dataset.autoplay) || 0;
      if (delay > 0) timer = setInterval(() => goTo(current + 1), delay);
    }

    // Initialise — hide all but first
    slides.forEach((s, i) => { if (i > 0) s.setAttribute('aria-hidden', 'true'); });
    dots[0]?.classList.add('active');
    dots[0]?.setAttribute('aria-current', 'true');
    startAuto();

    nextBtn?.addEventListener('click', () => { goTo(current + 1); clearInterval(timer); startAuto(); });
    prevBtn?.addEventListener('click', () => { goTo(current - 1); clearInterval(timer); startAuto(); });
    dots.forEach((dot, i) => dot.addEventListener('click', () => { goTo(i); clearInterval(timer); startAuto(); }));

    // Touch/swipe support
    let touchStartX = 0;
    track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) { goTo(current + (diff > 0 ? 1 : -1)); clearInterval(timer); startAuto(); }
    });
  });
}

// ── Tab panels ──────────────────────────────────────────────────────────
export function initTabs() {
  document.querySelectorAll('[data-tabs]').forEach(container => {
    const buttons = container.querySelectorAll('.tab-btn');
    const panels  = container.querySelectorAll('.tab-panel');

    buttons.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        panels[i]?.classList.add('active');
      });
    });
  });

  // Product page tabs
  document.querySelectorAll('[data-product-tabs]').forEach(container => {
    const buttons = container.querySelectorAll('.product-tab-btn');
    const panels  = container.querySelectorAll('.product-tab-content');
    buttons.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        panels[i]?.classList.add('active');
      });
    });
  });
}

// ── FAQ accordion ───────────────────────────────────────────────────────
export function initFAQ() {
  document.querySelectorAll('.faq-item__btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const item    = btn.closest('.faq-item');
      const isOpen  = item.classList.contains('is-open');
      // Close all
      document.querySelectorAll('.faq-item.is-open').forEach(el => el.classList.remove('is-open'));
      if (!isOpen) item.classList.add('is-open');
    });
  });
}

// ── Announcement bar dismiss ────────────────────────────────────────────
export function initAnnouncement() {
  const bar   = document.querySelector('.announcement-bar');
  const close = document.querySelector('.announcement-bar__close');
  close?.addEventListener('click', () => {
    bar?.remove();
    sessionStorage.setItem('ann_dismissed', '1');
  });
  if (sessionStorage.getItem('ann_dismissed') === '1') bar?.remove();
}

// ── Lazy image loading ──────────────────────────────────────────────────
export function initLazyImages() {
  if ('loading' in HTMLImageElement.prototype) {
    // Native lazy loading supported — mark as loaded for CSS transition
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
      if (img.complete) img.classList.add('loaded');
      else img.addEventListener('load', () => img.classList.add('loaded'));
    });
    return;
  }
  // Fallback: IntersectionObserver
  const obs = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const img = entry.target;
      if (img.dataset.src) img.src = img.dataset.src;
      img.classList.add('loaded');
      observer.unobserve(img);
    });
  }, { rootMargin: '200px' });

  document.querySelectorAll('img[data-src]').forEach(img => obs.observe(img));
}

// ── Sticky ATC bar on product page ──────────────────────────────────────
export function initStickyATC() {
  const atcBar  = document.querySelector('.sticky-atc');
  const mainAtc = document.querySelector('.product-add-row');
  if (!atcBar || !mainAtc) return;

  const obs = new IntersectionObserver(entries => {
    atcBar.classList.toggle('visible', !entries[0].isIntersecting);
  }, { threshold: 0 });
  obs.observe(mainAtc);
}

// ── Wishlist toggle ─────────────────────────────────────────────────────
export function initWishlist() {
  const KEY = 'vapier_wishlist';

  function getList() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; }
    catch { return []; }
  }
  function saveList(list) { localStorage.setItem(KEY, JSON.stringify(list)); }

  function updateButtons() {
    const list = getList();
    document.querySelectorAll('[data-wishlist-toggle]').forEach(btn => {
      const handle = btn.dataset.wishlistToggle;
      const inList = list.includes(handle);
      btn.classList.toggle('active', inList);
      btn.setAttribute('aria-label', inList ? 'Remove from wishlist' : 'Add to wishlist');
    });
  }

  document.querySelectorAll('[data-wishlist-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const handle = btn.dataset.wishlistToggle;
      const list   = getList();
      const idx    = list.indexOf(handle);
      if (idx >= 0) list.splice(idx, 1);
      else list.push(handle);
      saveList(list);
      updateButtons();
    });
  });

  updateButtons();

  // Render wishlist page
  const grid = document.querySelector('[data-wishlist-grid]');
  if (!grid) return;
  const list = getList();
  if (list.length === 0) {
    grid.innerHTML = `<div class="empty-state">
      <div class="empty-state__icon">♡</div>
      <h2 class="empty-state__title">Your Wishlist is Empty</h2>
      <p class="empty-state__text">Save items you love by clicking the heart icon on any product.</p>
      <a href="collection.html" class="btn btn--dark">Browse Products</a>
    </div>`;
  }
}

// ── Product gallery thumbnails ───────────────────────────────────────────
export function initProductGallery() {
  const mainImg = document.querySelector('.product-gallery__main-img');
  const thumbs  = document.querySelectorAll('.thumb-btn');
  if (!mainImg || !thumbs.length) return;

  thumbs.forEach(btn => {
    btn.addEventListener('click', () => {
      const src = btn.dataset.src;
      const alt = btn.dataset.alt || '';
      if (src) { mainImg.src = src; mainImg.alt = alt; }
      thumbs.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
  thumbs[0]?.classList.add('active');
}

// ── Variant swatches ──────────────────────────────────────────────────────
export function initVariantSwatches() {
  document.querySelectorAll('.swatches').forEach(group => {
    group.querySelectorAll('.swatch').forEach(sw => {
      sw.addEventListener('click', () => {
        group.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
        sw.classList.add('active');
        // Update variant label display
        const labelEl = group.closest('.variant-group')?.querySelector('.variant-selected');
        if (labelEl) labelEl.textContent = sw.textContent.trim();
      });
    });
    // Set first active
    group.querySelector('.swatch')?.classList.add('active');
  });
}

// ── Filter sidebar (mobile toggle) ──────────────────────────────────────
export function initFilters() {
  const openBtn  = document.querySelector('.mobile-filter-btn');
  const sidebar  = document.querySelector('.filter-sidebar');
  const overlay  = document.querySelector('.overlay');

  openBtn?.addEventListener('click', () => {
    sidebar?.classList.add('is-open');
    overlay?.classList.add('is-visible');
    document.body.style.overflow = 'hidden';
  });

  document.querySelector('[data-filter-close]')?.addEventListener('click', () => {
    sidebar?.classList.remove('is-open');
    overlay?.classList.remove('is-visible');
    document.body.style.overflow = '';
  });
}

// ── Age gate ──────────────────────────────────────────────────────────────
export function initAgeGate() {
  const gate = document.querySelector('.age-gate');
  if (!gate) return;
  if (sessionStorage.getItem('age_verified') === '1') { gate.remove(); return; }
  gate.style.display = 'flex';

  gate.querySelector('[data-age-confirm]')?.addEventListener('click', () => {
    sessionStorage.setItem('age_verified', '1');
    gate.classList.add('age-gate--hiding');
    setTimeout(() => gate.remove(), 400);
  });
  gate.querySelector('[data-age-deny]')?.addEventListener('click', () => {
    window.location.href = 'https://www.google.com';
  });
}
