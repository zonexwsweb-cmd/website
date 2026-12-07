# IMPLEMENTATION ROADMAP
**Phase 01 → Final Shopify Theme**

---

## Overview

| Phase | Scope | Output | Prerequisite |
|---|---|---|---|
| Phase 01 | Reference audit | 12 specification documents | ✅ Complete |
| Phase 02 | Core HTML/CSS/JS templates | 11 static HTML pages, design system | Phase 01 |
| Phase 03 | Interactive components | Fully interactive standalone site | Phase 02 |
| Phase 04 | Data integration | JSON-driven content, all templates populated | Phase 03 |
| Phase 05 | Shopify Liquid conversion | Deployable Shopify theme | Phase 04 |
| Phase 06 | QA and launch | Tested, optimized, deployed theme | Phase 05 |

---

## Phase 02 — Core Templates

**Goal:** Build all 11 captured page templates as static HTML with full CSS design system. No JavaScript interactions yet — layout, typography, and visual design only.

**Deliverables:**

| File | Template |
|---|---|
| `FINAL_WEBSITE/pages/index.html` | Homepage (static sections, placeholder images) |
| `FINAL_WEBSITE/pages/collection.html` | Collection listing (static grid, filter sidebar) |
| `FINAL_WEBSITE/pages/product.html` | Product detail (static gallery, static form) |
| `FINAL_WEBSITE/pages/blog.html` | Blog listing |
| `FINAL_WEBSITE/pages/article.html` | Blog article |
| `FINAL_WEBSITE/pages/cart.html` | Cart page |
| `FINAL_WEBSITE/pages/wishlist.html` | Wishlist page |
| `FINAL_WEBSITE/pages/about.html` | About Us |
| `FINAL_WEBSITE/pages/contact.html` | Contact |
| `FINAL_WEBSITE/pages/faq.html` | FAQ |
| `FINAL_WEBSITE/pages/404.html` | Error page |

**CSS files to build:**

```
FINAL_WEBSITE/assets/css/
├── variables.css
├── reset.css
├── typography.css
├── layout.css
├── components/header.css
├── components/navigation.css
├── components/footer.css
├── components/product-card.css
├── components/buttons.css
├── components/forms.css
├── components/breadcrumbs.css
├── components/modals.css
├── components/drawers.css
├── components/icons.css
└── pages/*.css (one per page type)
```

**Acceptance criteria for Phase 02:**
- All pages render correctly at 390px, 768px, and 1440px
- No JavaScript required to view layout
- Design system tokens (colors, fonts, spacing) match specification
- All images have width/height attributes
- Zero external HTTP requests
- HTML validates with no errors (W3C)
- Lighthouse accessibility score ≥ 85

**Estimated duration:** 2–3 weeks

---

## Phase 03 — Interactive Components

**Goal:** Add all JavaScript interactions identified in the Interaction Specification. Vanilla ES modules only.

**JS modules to build:**

| Module | File | Interactions |
|---|---|---|
| Navigation | `js/modules/navigation.js` | Sticky header, mega menu hover, mobile menu drawer |
| Search | `js/modules/search.js` | Search modal, predictive search (client-side JSON) |
| Cart | `js/modules/cart.js` | Cart drawer, add-to-cart, quantity controls, localStorage cart |
| Product | `js/modules/product.js` | Variant selection, image gallery, sticky ATC, zoom |
| Wishlist | `js/modules/wishlist.js` | Add/remove wishlist, localStorage persistence |
| Filters | `js/modules/filters.js` | Collection filter, sort, URL param sync |
| Slideshow | `js/modules/slideshow.js` | Homepage hero carousel |
| ProductTabs | `js/modules/product-tabs.js` | Tab switching, product carousel |
| Lazy | `js/modules/lazy.js` | Image lazy loading (native or lazysizes) |
| AgeGate | `js/modules/age-gate.js` | Age verification modal on first visit |
| Countdown | `js/modules/countdown.js` | Sale countdown timer |
| RecentProducts | `js/modules/recent-products.js` | localStorage recently viewed |

**Entry point:**

```
FINAL_WEBSITE/assets/js/
├── main.js          (ES module entry point — imports all modules)
└── modules/
    └── *.js
```

**Third-party JS to self-host (MIT licensed):**

| Library | Version | Use |
|---|---|---|
| lazysizes | 5.x | Image lazy loading fallback for older browsers |
| photoswipe | 5.x | Product image lightbox |
| slick / Swiper | Swiper 11 | Carousels (replace Slick with modern Swiper) |

**Acceptance criteria for Phase 03:**
- All interactions from INTERACTION_SPECIFICATION verified
- Cart state persists across page reloads (localStorage)
- Wishlist state persists (localStorage)
- Mobile menu opens/closes correctly
- Mega menu accessible via keyboard
- Filter system updates product grid without page reload
- Lighthouse performance score ≥ 80 on collection and product pages
- Lighthouse accessibility score ≥ 90

**Estimated duration:** 3–4 weeks

---

## Phase 04 — Data Integration

**Goal:** Replace all static/hardcoded HTML content with JSON-driven rendering. Build the data layer.

**Data files to create:**

```
FINAL_WEBSITE/data/
├── settings.json
├── navigation.json
├── homepage.json
├── faq.json
├── products/
│   ├── smok-novo-cartridge.json
│   ├── 100ml-nic-salt-juice.json
│   └── ... (one file per product)
├── collections/
│   ├── all.json
│   ├── best-vapes.json
│   └── ... (one file per collection)
└── blog/
    ├── fashion/
    │   └── *.json
    └── news/
        └── *.json
```

**Rendering approach options:**

| Option | Complexity | Shopify-readiness |
|---|---|---|
| A. Pure JS fetch + DOM templating | Low | High — mirrors Liquid data flow |
| B. Build-time static generation (11ty/Vite) | Medium | Medium |
| C. Plain HTML + data-* attributes | Low | Medium |

**Recommended:** Option A for maximum Shopify conversion fidelity. Each template fetches its data file on load and renders via `innerHTML` / template literals.

**Acceptance criteria for Phase 04:**
- All pages render from JSON — no hardcoded content in HTML
- Product catalog shows all 15 products
- Collection pages show correct product subsets
- Blog sections show articles
- Search returns results from product JSON

**Estimated duration:** 2 weeks

---

## Phase 05 — Shopify Liquid Conversion

**Goal:** Convert FINAL_WEBSITE into a deployable Shopify OS 2.0 theme.

**Work breakdown:**

| Task | Effort | Notes |
|---|---|---|
| Create theme directory structure | 0.5 days | Per SHOPIFY_CONVERSION_PLAN.md |
| `layout/theme.liquid` | 1 day | Header, footer, global CSS/JS |
| Convert all sections to `.liquid` | 5 days | One day per major section group |
| Convert snippets | 2 days | product-card, breadcrumb, pagination, price, swatch |
| JSON templates | 1 day | All 12 templates |
| `settings_schema.json` | 2 days | Full customizer schema |
| Cart API integration | 2 days | Replace localStorage with Shopify Cart API |
| Predictive search API | 1 day | Switch to `/search/suggest.json` |
| Collection filter (Shopify facets) | 2 days | Replace client-side with Shopify filter API |
| Product form (variants) | 2 days | Shopify variant JS + form action |
| Testing in Shopify dev store | 3 days | Full QA cycle |

**Estimated duration:** 3–4 weeks

---

## Phase 06 — QA and Launch

**QA checklist:**
- [ ] All 12 page templates render correctly in Shopify
- [ ] Theme customizer: all settings function
- [ ] Add-to-cart works end-to-end
- [ ] Checkout redirect works
- [ ] Mobile responsiveness verified on physical devices (iOS/Android)
- [ ] Lighthouse scores meet targets on live Shopify domain
- [ ] No console errors
- [ ] No broken links or missing assets
- [ ] Age gate displays on first visit
- [ ] Cookie consent banner present
- [ ] All `alt` attributes populated
- [ ] Canonical URLs correct
- [ ] Sitemap generated by Shopify

**Estimated duration:** 1–2 weeks

---

## Milestone Summary

| Milestone | Deliverable | Est. Duration |
|---|---|---|
| M1 — Phase 01 complete | 12 audit documents | ✅ Done |
| M2 — Design system live | All pages render, correct design | 2–3 weeks |
| M3 — Interactive site complete | Fully functional standalone | 3–4 weeks |
| M4 — Data-driven site | All content from JSON | 2 weeks |
| M5 — Shopify theme complete | Deployable .zip | 3–4 weeks |
| M6 — Launch ready | QA passed, deployed | 1–2 weeks |
| **Total** | | **~14–17 weeks** |

---

## Development Conventions

| Convention | Standard |
|---|---|
| HTML | Semantic HTML5, no presentational elements |
| CSS naming | BEM methodology (`.block__element--modifier`) |
| CSS units | `rem` for typography, `px` for borders/shadows, `%` / `fr` for layout |
| JavaScript | Vanilla ES2020 modules, no jQuery, no bundler required |
| Images | WebP with JPEG/PNG fallback, `loading="lazy"` below fold |
| File naming | kebab-case for all files and directories |
| Version control | Git with meaningful commit messages per component |
| Browser support | Last 2 versions of Chrome, Firefox, Safari, Edge + iOS Safari 15+ |

---

## Component Development Order

Build in this sequence to unblock dependent work:

1. `variables.css` + `reset.css` + `typography.css`
2. `layout.css` (grid + container)
3. Header component (HTML + CSS only)
4. Footer component (HTML + CSS only)
5. Product card component
6. Homepage page (all sections, static)
7. Collection page (grid + filter sidebar, static)
8. Product detail page (static)
9. Remaining pages (cart, blog, article, about, contact, faq, 404)
10. Navigation JS (sticky + mega menu + mobile)
11. Cart JS
12. Product variant JS
13. Filter JS
14. Search JS
15. All remaining JS modules
16. Data layer (JSON files + template renderers)
17. Shopify Liquid conversion
