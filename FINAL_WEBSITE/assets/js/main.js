/**
 * main.js — ES module entry point for Vapier storefront
 * Phase 02: layout + static interactions
 * Phase 03: will add AJAX cart, predictive search, full filter
 */

import { initHeader }         from './modules/header.js';
import { initSearch }         from './modules/search.js';
import { initCart }           from './modules/cart.js';
import {
  initSlideshow,
  initTabs,
  initFAQ,
  initAnnouncement,
  initLazyImages,
  initStickyATC,
  initWishlist,
  initProductGallery,
  initVariantSwatches,
  initFilters,
  initAgeGate
} from './modules/ui.js';

document.addEventListener('DOMContentLoaded', () => {
  initAgeGate();
  initAnnouncement();
  initHeader();
  initSearch();
  initCart();
  initSlideshow();
  initTabs();
  initFAQ();
  initLazyImages();
  initStickyATC();
  initWishlist();
  initProductGallery();
  initVariantSwatches();
  initFilters();
});
