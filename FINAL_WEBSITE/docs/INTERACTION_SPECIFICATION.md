# INTERACTION SPECIFICATION
**Phase 01 — Observable Interaction Patterns**

Interactions marked **[VERIFIED]** have direct HTML/CSS/JS evidence in the capture.
Interactions marked **[INFERRED]** are deduced from DOM structure, class names, or JavaScript file presence but were not observed in a live execution trace.
Interactions marked **[NOT CAPTURED]** have no evidence and must be designed from scratch.

---

## 1. Navigation

### 1.1 Desktop Mega Menu
**Status:** [VERIFIED]

**Trigger:** Hover on a `.main-menu__nav-item.menu-dropdown` element.

**Behavior:**
- Dropdown panel `.menu-dropdown__content` becomes visible
- Three menu types exist: image-grid (`--megamenu`), columns-with-links, and blog-posts
- Custom width set via inline `style="width:750px"` on the content container
- Position variants: `.width_custom_pos` (custom horizontal offset), `.width_custom_pos_right` (right-aligned)

**Evidence:** Class structure and HTML confirmed in `homepage-desktop.html`. JavaScript in `wpbingo.js` handles the hover logic (content not executable — inferred from class naming convention).

### 1.2 Sticky Header
**Status:** [VERIFIED — class presence confirmed, scroll trigger INFERRED]

**Trigger:** Page scroll beyond header height.

**Behavior:**
- `.bwp-header` gains class `.sticky`
- Background transitions from `transparent` to `#ffffff` (on homepage only — `body.template-index`)
- Nav link color transitions from `#ffffff` to `#000000`
- `data-sticky_header="true"` attribute on the header element confirms opt-in

**Evidence:** `data-sticky_header="true"` confirmed. CSS targeting `.bwp-header:not(.sticky)` confirmed. Transition behaviour inferred from CSS.

### 1.3 Mobile Menu
**Status:** [VERIFIED — HTML structure; open state INFERRED]

**Trigger:** Click on `.js-menu-mobile.btn.menu-mobile__btn` (hamburger with Feather `menu` icon).

**Behavior:**
- Activates the `.menu-mobile__nav` drawer (inferred: adds an `active` or `open` class)
- Off-canvas panel slides in from left or top (inferred from `.js-drawer` class pattern)
- Close button within the drawer dismisses it
- Overlay (`.drawer__overlay.js-drawer-close`) click also dismisses

**Evidence:** Button HTML confirmed in `homepage-mobile.html`. Drawer infrastructure (`.js-drawer`, `.drawer__overlay`) confirmed in collection page HTML. Open state screenshot not isolated.

### 1.4 Mobile Search Toggle
**Status:** [VERIFIED]

**Trigger:** Click `.search-toggle` icon in mobile header.

**Behavior:**
- `.content-search-toggle` div expands to reveal search input
- `.close-search-toggle` element collapses it
- Contains the same `predictive-search` component as the desktop modal

**Evidence:** Full HTML of the toggle and inner search confirmed in `homepage-mobile.html`.

---

## 2. Search

### 2.1 Predictive Search
**Status:** [VERIFIED — HTML structure; API response INFERRED]

**Trigger:** Keypress in `.search__input.field__input` (name="q").

**Behavior:**
- Input has `autocomplete="off"`, `aria-autocomplete="list"`, `aria-haspopup="listbox"`
- `predictive-search.js` (5.7 KB) handles the AJAX call — in reference it hits `/search/suggest.json`
- Results render into `.predictive-search-content-product` (products) and `.predictive-search-content-blog` (articles)
- Loading state: `.predictive-search__loading-state` shown during fetch
- Empty result state: not captured

**Standalone plan:** Implement client-side search using a pre-built products JSON index. No server call required.

### 2.2 Search Results Page (`/search`)
**Status:** [NOT CAPTURED]

No rendered HTML or screenshot of the `/search` results page was captured.

**Implementation plan:** Design a results page using the collection-listing layout with a search query display header. Filter/sort controls reuse the collection template.

---

## 3. Cart

### 3.1 Cart Drawer (Add to Cart)
**Status:** [VERIFIED — HTML structure; JS trigger INFERRED]

**Trigger:** Click `.btn--add-to-cart` or `.btn--secondary-accent` on a product form.

**Behavior:**
- Form submits to `/cart/add` (Shopify endpoint)
- On success, the `.js-drawer.drawer--right.drawer--has-fixed-footer` slides in from the right
- Drawer contains:
  - `.drawer__header` (title + close button)
  - `.drawer__inner` (`.ajaxcart__line-item` rows)
  - `.ajaxcart__footer` with:
    - `.ajaxcart__footer-price` (subtotal)
    - `.ajaxcart__footer-discount` (discount codes)
    - `.cart-modal__btn--viewcart` (View Cart)
    - `.cart-modal__btn--checkout` (Checkout)
- `.drawer__overlay.js-drawer-close` click dismisses drawer

**Evidence:** Full drawer HTML confirmed in collection page DOM. `wpbingo.js` handles the AJAX submission (inferred). `.js-drawer-close` class confirmed.

### 3.2 Quantity Controls
**Status:** [VERIFIED — HTML; JS INFERRED]

**Elements:** `.drawer__quantity` with increment/decrement buttons and a number input.

**Evidence:** Class `.drawer__quantity` confirmed in cart drawer DOM.

### 3.3 Cart Note
**Status:** [VERIFIED]

**Elements:** `.ajaxcart__note-label` and `.ajaxcart__note-input.form-control` textarea within the drawer.

### 3.4 Cart Page
**Status:** [VERIFIED — static state only]

Cart page at `/cart` renders a full-page cart (line items, subtotal, checkout button). Screenshot and HTML captured. Dynamic add/remove/quantity-update interactions not captured live.

---

## 4. Product Detail Page

### 4.1 Variant Selection (Swatches)
**Status:** [VERIFIED — HTML; selection JS INFERRED]

**Trigger:** Click `.swatch-items label` for a size/color option.

**Behavior:**
- Selected swatch gains `.active` class
- Price, compare-at price, and available quantity update (inferred from `wpbingo.js`)
- Product image may change to variant-specific image (inferred)

**Evidence:** Swatch HTML with `data-variant`, `data-index` attributes confirmed. `.swatch-items.active` class confirmed in product HTML. 3 size options (30ml, 40ml, 50ml) confirmed for SMOK Novo Cartridge.

### 4.2 Image Gallery (Slick Carousel)
**Status:** [VERIFIED — HTML; carousel initialization INFERRED]

**Structure:**
```
.js-product-single-media.product-single__media--thumbnails
└── .js-product-media-group (Slick initialized)
    └── .js-product-media-item.slick-slide (each image)
```

**Behavior:** Slick carousel renders thumbnails + main image. Click on thumbnail updates main image. Slick classes (`slick-initialized`, `slick-slide`, `slick-current`, `slick-active`) confirmed in rendered DOM.

### 4.3 PhotoSwipe Lightbox
**Status:** [INFERRED]

`photoswipe.min.js` and `photoswipe.css` are loaded on product pages. Clicking the main product image likely opens a fullscreen lightbox.

**Evidence:** JS and CSS files present. Lightbox open state not captured.

### 4.4 Sticky Add-to-Cart
**Status:** [VERIFIED — HTML; scroll trigger INFERRED]

**Elements:**
- `.sticky-cart-single` container
- `.row.sticky` inner content
- `.price-sticky` price display
- `.close-sticky` dismiss button

**Behavior:** When the main ATC button scrolls out of view, the sticky bar appears at the bottom of the viewport.

### 4.5 Wishlist Toggle
**Status:** [VERIFIED — HTML; persistence INFERRED]

**Trigger:** Click `button[button-wishlist]` with `data-product-handle` attribute.

**Behavior:** Toggles the product in a client-side wishlist. The reference uses a custom JS wishlist stored (likely in `localStorage` via `recent-product.min.js` or a custom module in `wpbingo.js`).

**Standalone plan:** Implement using `localStorage` with a simple `wishlist[]` array of product handles.

### 4.6 Product Tabs (Description / Reviews / Additional Info)
**Status:** [VERIFIED — HTML structure; tab switching INFERRED]

**Elements:** `.tab-pane.fade` and `.tab-pane.fade.show` within product section.

**Behavior:** Click tab label → active tab becomes `.show`, others hide. Standard Bootstrap tab pattern.

---

## 5. Collection / Filtering

### 5.1 Filter Sidebar
**Status:** [VERIFIED — HTML; filter apply INFERRED]

**Elements:**
- `.collection-filter` sidebar container
- `.facets__disclosure.js-filter` for each filter group
- `.disclosure-has-popup` pattern (details/summary or custom)
- Price filter: `.field__input.price-filter-min-text` and `.price-filter-max-text`
- Color swatch filter: `.filter-color.wpb-variants-swatch`
- Label filter: `.filter-label.wpb-variants-swatch`

**Behavior:** Selecting a filter value triggers `facets.js` to fetch filtered results (in Shopify, URL params update: `?filter.p.m.color=red`). Page updates without full reload.

**Standalone plan:** Implement client-side JSON filtering. Filter functions apply to the product JSON array and re-render the product grid.

### 5.2 Sort Controls
**Status:** [VERIFIED — HTML; sort apply INFERRED]

**Elements:**
- `.facet-filters.sorting` container
- `.facet-filters__sort.select__select` dropdown
- Two instances: one shown (`.caption`), one hidden (`.d-none`) — responsive display toggle

### 5.3 Pagination
**Status:** [VERIFIED — HTML structure only]

**Elements:** `.js-collection-pagination.page-collection-footer` → `.pagination__navigation` → `.pagination`

**Behavior:** Standard numbered pagination. Dynamic loading not confirmed.

---

## 6. Product Cards (Collection Grid)

### 6.1 Hover State
**Status:** [VERIFIED — CSS; animation INFERRED from class names]

**Behavior:**
- `.product-card__img-visible` fades out
- `.product-card__img-hidden` (secondary image) fades in
- `.product-card__quickview` button appears
- Transition driven by CSS `.fade-in` class and `transform` on `.product-card__image-wrapper`

### 6.2 Quick View
**Status:** [VERIFIED — HTML structure; modal load INFERRED]

**Trigger:** Click `.js-btn-quickview.btn--quickview`.

**Behavior:** Opens a modal with the product form (`.product-quickview__variants`). Content loaded via AJAX (inferred from `wpbingo.js`).

**Standalone plan:** Pre-render quick-view modals for each product and show/hide on click using `aria-modal`.

### 6.3 Swatch Selection on Card
**Status:** [VERIFIED]

**Behavior:** Clicking a swatch in `.wpb-variants-swatch` on the product card updates the card's displayed image variant.

---

## 7. Homepage Interactions

### 7.1 Slideshow
**Status:** [VERIFIED — Slick initialized; autoplay INFERRED]

**Elements:** `.wpbingo-section--slideshow` → Slick carousel with `data-nav="true"`, `data-infinite="true"`, `data-autoplay="false"`.

**Evidence:** `data-autoplay="false"` confirmed — slideshow does not autoplay in the capture.

### 7.2 Product Tabs
**Status:** [VERIFIED]

**Elements:**
- `.product-tabs__nav` with tab links using `data-toggle="tab"` and `href="#product-tabs-{id}N"`
- Three tabs: LATEST PRODUCTS, TOP RATING, FEATURED
- Each tab panel is a Slick carousel with `data-columns="5"` on desktop

**Behavior:** Click tab → panel becomes active. Carousel within the panel is re-initialized or was pre-initialized.

### 7.3 Newsletter Form
**Status:** [VERIFIED — HTML; submit handler INFERRED]

**Form action:** Mailchimp JSONP endpoint. The reference implementation connects to Mailchimp.

**Standalone plan:** Implement form with client-side validation and a placeholder success state. No third-party connection required for static implementation.

---

## 8. Countdown Timer
**Status:** [INFERRED]

`jquery.countdown.js` (5.0 KB) is loaded. `.countdown-quickview` class is present on product cards. This suggests a countdown timer appears on products (likely a sale/deal timer).

**Evidence:** JS file confirmed. No rendered countdown timer observed in captured screenshots. The `.countdown-quickview.hidden` class in DOM suggests it was hidden during capture.

**Standalone plan:** Implement a reusable countdown component with a configurable target date.

---

## 9. Recently Viewed Products
**Status:** [INFERRED]

`recent-product.min.js` (4.4 KB) is loaded. This script typically stores recently viewed product handles in `localStorage` and renders a "Recently Viewed" section.

**Evidence:** JS file confirmed. No "Recently Viewed" section visible in captured product page screenshots. May be a hidden section or only appears after multiple product views.

**Standalone plan:** Implement using `localStorage` with a maximum of 6 entries.

---

## 10. Image Lazy Loading
**Status:** [VERIFIED]

**Library:** `lazysizes.min.js` (26.7 KB)

**Pattern:**
- Images use `class="lazyload"` and `data-src` / `data-srcset` attributes
- `data-sizes="auto"` enables responsive size calculation
- After load: class changes to `lazyloaded`, `ls-is-cached` for cached images
- Fade-in transition via `.fade-in` class

**Evidence:** Class patterns confirmed throughout all rendered HTML files.

---

## 11. Currency Switcher
**Status:** [INFERRED]

`currencies.js` (21.1 KB) is loaded. This is a multi-currency conversion script. No currency selector UI was captured in screenshots.

**Standalone plan:** Implement a simple USD-only display. Currency switching is a Shopify feature not needed for the standalone prototype.

---

## 12. Age Gate / Compliance Modal
**Status:** [NOT CAPTURED]

Vape/nicotine product sites commonly require an age verification gate. No age gate overlay was captured in any screenshots or HTML.

**Status:** Cannot be verified from captures. Recommend implementing an age verification modal for the standalone site given the product category.

---

## 13. 360° Product Image
**Status:** [INFERRED]

`360imagerotate.js` (5.0 KB) is loaded. No 360° image viewer was observed in captured product screenshots.

**Standalone plan:** Implement as optional feature if product images support it. Can be deferred to Phase 2.

---

## Interaction Implementation Priority

| Interaction | Priority | Complexity | Phase |
|---|---|---|---|
| Sticky header | High | Low | Phase 2 |
| Mobile menu drawer | High | Medium | Phase 2 |
| Cart drawer (add to cart) | High | Medium | Phase 2 |
| Variant swatch selection | High | Medium | Phase 2 |
| Product image gallery | High | Medium | Phase 2 |
| Collection filter (client-side) | High | High | Phase 2 |
| Lazy loading images | High | Low | Phase 2 |
| Mega menu hover | High | Medium | Phase 2 |
| Predictive search (client-side) | Medium | Medium | Phase 2 |
| Product tabs | Medium | Low | Phase 2 |
| Homepage slideshow | Medium | Low | Phase 2 |
| Wishlist (localStorage) | Medium | Low | Phase 2 |
| Quick view modal | Medium | Medium | Phase 3 |
| Sticky ATC bar | Medium | Low | Phase 3 |
| Countdown timer | Low | Low | Phase 3 |
| Recently viewed | Low | Low | Phase 3 |
| Age gate modal | Medium | Low | Phase 2 |
| 360° image viewer | Low | High | Phase 4 |
| Search results page | Medium | Medium | Phase 3 |
| Newsletter form (static) | Low | Low | Phase 2 |
