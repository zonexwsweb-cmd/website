# RESPONSIVE SPECIFICATION
**Phase 01 — Breakpoint and Layout Behavior Documentation**

---

## 1. Breakpoint System

Extracted from `e433d0ec4da4-css-site.css`, `03b5c373f0c2-css-product.css`, `586b89ce1294-css-collection.css`, and inline section styles.

| Breakpoint Name | Width Condition | Applies To |
|---|---|---|
| XS | max-width: 480px | Smallest phones |
| Mobile | max-width: 767px | All phones |
| Tablet (small) | min-width: 576px | Landscape phones and up |
| Tablet | min-width: 768px | Tablets and up |
| Tablet range | min 768px – max 991px | Tablet portrait only |
| Desktop (small) | min-width: 991px | Laptop and up |
| Desktop range | min 992px – max 1199px | Small laptop only |
| Desktop | min-width: 1200px | Standard desktop and up |
| Large desktop | min-width: 1440px | Wide monitors |
| XL range | min 1510px – max 1510px | Very wide (niche) |

**Screenshot capture sizes (confirmed):**
- Desktop: 1440px
- Tablet: 768px
- Mobile: 390px

---

## 2. Container Widths

| Breakpoint | Container Max-Width | Notes |
|---|---|---|
| Mobile (<768px) | 100% | Full width, no horizontal padding except gutters |
| Tablet (768–991px) | 100% | Full width |
| Desktop (992–1199px) | 960px | Standard Bootstrap container |
| Desktop (1200px+) | 1770px | Custom wide container (`.bwp-header .header-desktop`, section containers) |

The header and most sections use the custom `1770px` max-width container. Standard Bootstrap `1200px` container applies as a fallback for non-customized sections.

---

## 3. Header Behavior Per Breakpoint

### Desktop (≥1200px)
- Full horizontal navigation bar visible
- Logo left, navigation center, icons right
- Mega menu dropdowns on hover
- Header is transparent on homepage, white on sticky

### Tablet (768–1199px)
- Full navigation hidden (`header-desktop` → may collapse)
- Mobile header with hamburger takes over (inferred breakpoint: `1199px` based on `@media (min-width:1199px)` targeting desktop styles)
- Logo centered, cart + hamburger right

### Mobile (<768px)
- Mobile header: hamburger left, logo center, cart right
- Tap hamburger → off-canvas menu drawer
- Separate search toggle below hamburger area

**Evidence:** `@media (min-width:1199px)` block confirmed in header inline style targeting desktop-specific overrides for the homepage transparent state.

---

## 4. Product Grid Columns

Extracted from Slick carousel `data-` attributes in product tabs section and collection page grid.

| Viewport | Columns | Attribute |
|---|---|---|
| Desktop ≥1440px | 5 | `data-columns="5"` |
| Desktop 1200–1439px | 4 | `data-column1440="4"` |
| Tablet 992–1199px | 3 | `data-column1="3"` |
| Tablet 768–991px | 3 | `data-column2="3"` |
| Mobile 480–767px | 1 | `data-column3="1"` |
| Mobile <480px | 1 | `data-column4="1"` |

**Collection page grid:** Uses CSS grid/flexbox with matching column counts. The same responsive pattern applies.

---

## 5. Footer Layout Per Breakpoint

Extracted from footer inline styles.

| Breakpoint | Column Layout |
|---|---|
| Desktop (≥992px) | 4 columns, each 25% width |
| Tablet (768–991px) | 2 columns, each 50% width |
| Mobile (<768px) | 1 column, 100% width; accordion toggle on each section |

**Mobile footer accordion:** Each footer column heading becomes a toggle button. Content collapses/expands. Class `.content-toggle` manages this. Accordion logic is in `wpbingo.js` (inferred).

---

## 6. Mega Menu — Responsive Behavior

| Breakpoint | Behavior |
|---|---|
| Desktop (≥1200px) | Hover-activated dropdown, full column layout |
| Tablet / Mobile | Mega menu hidden; mobile nav drawer replaces it |

The mega menu is desktop-only. Verified: mobile HTML uses `.menu-mobile__nav` list, not the `.main-menu__nav` mega menu structure.

---

## 7. Product Detail Page Layout

| Breakpoint | Layout |
|---|---|
| Desktop (≥992px) | Two-column: gallery left, product info right |
| Tablet (768–991px) | Same two-column, narrower |
| Mobile (<768px) | Single column: gallery full-width stacked above product info |

**Evidence:** `.row.sticky` and `.product-single__media` layout classes confirmed. `.sticky-cart-single` is positioned differently at mobile (inferred from class names, layout not separately screenshotted).

---

## 8. Collection Page Layout

| Breakpoint | Sidebar | Product Grid |
|---|---|---|
| Desktop (≥992px) | Sidebar left (fixed width), grid right | 4 columns |
| Tablet (768–991px) | Sidebar toggleable or hidden | 3 columns |
| Mobile (<768px) | Filter drawer (off-canvas) | 2 columns or 1 column |

**Filter display on mobile:** Filter button opens the sidebar as an overlay (inferred from class `.facets__disclosure.js-filter` with `disclosure-has-popup`).

---

## 9. Blog Layout Per Breakpoint

| Breakpoint | Article Grid |
|---|---|
| Desktop (≥1200px) | 4 articles per row |
| Tablet (768–1199px) | 2–3 articles per row |
| Mobile (<768px) | 1 article per row (full-width cards) |

**Evidence:** Blog listing page rendered HTML confirms `.article__list` with article cards. Column layout inferred from CSS class patterns.

---

## 10. Slideshow Responsive Behavior

Extracted from inline section styles targeting `@media (max-width:767px)`:

| Property | Desktop | Mobile |
|---|---|---|
| Heading font-size | 100px | 25px |
| Heading line-height | 120px | 30px |
| Subheading font-size | 20px | 14px |
| Description font-size | 20px | 14px |
| Button font-size | 14px | 12px |
| Button style | 2px white border, transparent bg | 1px black border |
| Button text color | White | Black |
| Caption padding | 0% | 30px 0 40px |

---

## 11. Typography Responsive Adjustments

Extracted from product tabs section inline styles and slideshow section:

| Element | Desktop | Mobile |
|---|---|---|
| Product tabs nav link | 18px / 44px line-height | 14px / 22px line-height |
| Newsletter heading | 30px / 35px | 20px / 20px, center-aligned |
| Newsletter description | 14px / 24px, left | 14px / 20px, center-aligned |
| Section heading (`.font-size-heading`) | 30px | Scales down (inferred) |

---

## 12. Image Responsive Strategy

The reference uses `lazysizes` with `data-sizes="auto"` and multi-width `srcset`.

**Pattern (from mega menu images):**
```html
<img data-srcset="image_180x.jpg 180w, image.jpg 330w" data-sizes="auto">
```

**Shopify CDN image transformation pattern:**
```
image.jpg?crop=center&height=390&v=...&width=330
image_180x.jpg?v=...  (auto-generated Shopify thumbnail)
```

**Implementation:** Self-host images in `FINAL_WEBSITE/assets/images/`. Use `<picture>` elements with `srcset` for responsive images. Sizes based on grid column widths at each breakpoint.

---

## 13. Breadcrumb Hero Image

| Breakpoint | Behavior |
|---|---|
| Desktop | Full-width hero image, text centered/left |
| Mobile | Same image, reduced height |

Background image: `bg-breadcrumb_jpg.webp` (1920×97 aspect — very wide banner). Available locally.

---

## 14. Acceptance Criteria

| Criterion | Target |
|---|---|
| Mobile layout | No horizontal scrollbar at 390px |
| Tablet layout | Correct at 768px and 1024px |
| Desktop layout | Correct at 1440px and 1920px |
| Touch targets | Minimum 44×44px on mobile |
| Font legibility | Minimum 14px body text at all sizes |
| Images | No layout shift — width/height attributes on all img tags |
| Navigation | Mobile menu accessible via keyboard |
| Forms | All inputs keyboard-accessible, labeled |
| Hover states | Visible at desktop only |
| Focus states | Visible at all viewport sizes |
| Print | Not in scope for Phase 2 |

---

## 15. CSS Grid vs Flexbox Strategy

| Component | Layout Method |
|---|---|
| Page container | CSS max-width + margin: auto |
| Header inner | Flexbox (justify-content: space-between) |
| Navigation bar | Flexbox (horizontal list) |
| Product grid | CSS Grid (auto-fill, minmax) |
| Product card | Flexbox (column direction) |
| Footer columns | CSS Grid (4 → 2 → 1 columns) |
| Two-banner | CSS Grid (2 columns → 1) |
| Three-banner | CSS Grid (3 columns → 1) |
| Product detail | CSS Grid (2 columns → 1) |
| Blog listing | CSS Grid (4 → 2 → 1) |

No Bootstrap grid dependency in the final implementation.
