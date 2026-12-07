# DESIGN SYSTEM
**Phase 01 — UI/UX Reference Documentation**
*All values extracted from css-variables.css, css-site.css, and rendered HTML. Evidence sources noted.*

---

## 1. Color Palette

Extracted from `body { ... }` in `b2ab86706a52-css-variables.css` and confirmed in rendered homepage HTML.

### Brand Colors

| Token | Hex | Usage |
|---|---|---|
| `--theme-color` | `#bd0028` | Primary CTA, active states, hover accents, newsletter background |
| `--hover-color` | `#bd0028` | Link and button hover (same as theme) |
| `--secondary-color` | `#ff9600` | Secondary accent (badges, sale labels) |

### Neutrals

| Token | Hex | Usage |
|---|---|---|
| `--white` | `#ffffff` | Backgrounds, card fills |
| `--body-bg-color` | `#ffffff` | Body background |
| `--gray-dark` | `#000000` | Primary text, headings |
| `--gray-dark-75` | `#000000BF` (75% opacity) | Secondary text |
| `--gray-dark-50` | `#0000007F` (50% opacity) | Muted text |
| `--gray-dark-25` | `#0000003F` (25% opacity) | Disabled elements |
| `--gray-dark-15` | `#00000026` (15% opacity) | Overlay shadows |
| `--text-color` | `#868686` | Body text, descriptions |
| `--text-color-75` | `#868686BF` | Muted body text |
| `--text-color-50` | `#8686867F` | Placeholder text |
| `--border-color` | `#e6e6e6` | Card borders, dividers |
| `--border-color-50` | `#e6e6e67F` | Subtle borders |

### Semantic

| Token | Hex | Usage |
|---|---|---|
| `--theme-color-15` | `#bd002826` | Light theme tint |
| `--theme-color-25` | `#bd00283F` | 25% theme overlay |
| `--theme-color-50` | `#bd00287F` | 50% theme overlay |
| `--theme-color-75` | `#bd0028BF` | 75% theme overlay |

### Header / Navigation

| Token | Hex | Usage |
|---|---|---|
| `--header-bg-color` | `#ffffff` | Sticky header background |
| `--header-color` | `#000000` | Header icon/text |
| `--header-hover-color` | `#000000` | Header hover |
| `--menu-color` | `#000000` | Navigation link text |
| `--menu-hover-color` | `#000000` | Navigation hover |
| `--menu-dropdown-bg` | `#ffffff` | Mega menu background |
| `--menu-dropdown-color` | `#868686` | Dropdown text |
| `--menu-dropdown-hover-color` | `#000000` | Dropdown hover |

**Homepage transparent header:** When on the homepage and not sticky, the header background is `transparent` and all nav/icon colors become `#ffffff` (white). Verified in inline `<style>` block targeting `body.template-index .bwp-header:not(.sticky)`.

### Footer

| Token | Hex | Usage |
|---|---|---|
| `--footer-color` | `#636363` | Footer text |
| `--footer-color-hover` | `#bd0028` | Footer link hover |

---

## 2. Typography

### Font Families

| Role | Font | Source | File |
|---|---|---|---|
| Body / UI | Montserrat | Google Fonts (variable, 100–900) | `caa72ea0843e-JTUQjIg1_...woff2`, `3dac51d0c0ab-JTUSjIg1_...woff2` |
| Heading / Brand accent | Audiowide Regular | Local TTF via `@font-face` | `6e9b8a1fd695-Audiowide-Regular.ttf` |
| Icon font | icomoon | Local TTF | `abfa00de2469-icomoon.ttf` |
| Icon font | Feather Icons | Local TTF | `cf589ddc0096-feather.ttf` |
| Icon font | FontAwesome | WOFF2 | `67ca7a2f2d5a-fontawesome-webfont.woff2` |
| Custom icon | wpbingo | Local TTF | `d84a0472d00c-wpbingo.ttf` |

**Google Fonts declared:**
- `Montserrat:ital,wght@0,100..900;1,100..900&display=swap`
- `Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap`

Note: Plus Jakarta Sans is referenced in the `<link>` tag but not in the CSS variables as `--font-family-base` or `--font-family-second`. It may be used in a specific section or is an unused alternate. Verified present in `59e305d6fee9-css2.css` and `a7405e89eaff-css2.css` (Google Fonts loader CSS files).

### Type Scale

Extracted from CSS variables and inline section styles:

| Level | Size | Line Height | Weight | Font | Evidence |
|---|---|---|---|---|---|
| Hero heading | `100px` | `120px` | 400 | Audiowide / Montserrat | Slideshow section inline style |
| H1 / Page title | `30px` | `35px` | 400 | `--font-size-heading` = 30px | CSS variable |
| H2 / Section heading | `30px` | Variable | 400–600 | Montserrat | Newsletter, section titles |
| Product name | `21px` | Auto | 600 | Montserrat | Product single title inline style |
| Product tabs nav | `18px` | `44px` | 600 | Montserrat | Product tabs section style |
| Footer heading | `13px` | `20px` | 600 | Montserrat | Footer inline style |
| Body base | `14px` | `24px` | 400 | Montserrat | `--font-size-base` |
| Small / meta | `12px` | Variable | 400 | Montserrat | css-site.css |
| Micro | `10–11px` | Variable | 400 | Montserrat | Badges, labels |

### Font Weight Tokens

| Token | Value | Usage |
|---|---|---|
| `--heading-font-weight-default` | 400 | Default headings |
| `--heading-font-weight-bold` | 600 | Bold headings |
| `--heading-font-weight-medium` | 400 | (same as default) |
| `--heading-font-weight-light` | 400 | (same as default) |
| `--body-font-weight-default` | 400 | Paragraphs |
| `--body-font-weight-bold` | 700 | Bold body text |
| `--body-font-weight-medium` | 500 | Medium body text |
| `--body-font-weight-light` | 300 | Light body text |

---

## 3. Responsive Breakpoints

Extracted from `e433d0ec4da4-css-site.css` and confirmed across component CSS files.

| Breakpoint | Min-width | Max-width | Equivalent to |
|---|---|---|---|
| XS / Mobile | — | 480px | Small phones |
| Mobile | — | 767px | All phones |
| Tablet (small) | 576px | — | Landscape phone up |
| Tablet | 768px | 991px | iPad portrait range |
| Tablet (large) | 991px | — | iPad landscape up |
| Desktop (small) | 992px | 1199px | Small laptop |
| Desktop | 1200px | — | Standard desktop |
| Desktop (large) | 1440px | — | Wide desktop |
| Ultra-wide | 1510px | — | Very wide screens |

**Screenshot capture sizes (confirmed from SCREENSHOTS folder):**
- Desktop: 1440px wide (122 screenshots)
- Tablet: 768px wide (122 screenshots)
- Mobile: 390px wide (122 screenshots)

---

## 4. Layout Containers

| Container | Max-width | Usage |
|---|---|---|
| `.container` (Bootstrap) | ~1770px | Header, most sections (custom overridden) |
| `.bwp-container` | 1770px | Product tabs, featured sections |
| Standard Bootstrap container | 1200px | Default fallback |
| Mobile full-width | 100% | Below 767px breakpoint |

**Note:** The site uses a very wide 1770px container, significantly wider than the Bootstrap default of 1200px. This creates a spacious layout on ultra-wide monitors.

---

## 5. Grid Structure

The site uses Bootstrap 4/5 grid system with custom extensions:

| Class | Description |
|---|---|
| `.row` | Standard Bootstrap row |
| `.col-*` | Standard Bootstrap columns |
| `.col-2-5` | Custom 20% (5-column layout) |
| `.col-lg-2-5` | Custom 5-column at large screens |
| `.col-md-2-5` | Custom 5-column at medium screens |

**Product grid columns (from `data-columns` attributes):**
- Desktop (≥1440px): 5 columns
- Desktop (≥1200px): 4 columns
- Tablet (≥991px): 3 columns
- Tablet (≥768px): 3 columns
- Mobile: 1 column

**Footer grid:** 4 equal columns (25% each) on desktop, 2×50% on tablet, 1×100% on mobile.

---

## 6. Spacing System

No CSS custom properties for spacing tokens were found. Spacing is set inline on a per-section basis.

**Observed section padding patterns:**
- Standard section: `padding: 40–60px 0`
- Newsletter section: `padding: 40px 0`
- Header desktop: `padding: 25px 0`
- Breadcrumb: image-height driven

**Component-level spacing:**
- Footer heading margin: `0 0 40px 0`
- Product title margin: `0 0 10px`
- Border product divider: `margin: 15px 0`

---

## 7. Header and Navigation

**Structure (verified from homepage HTML):**

```
bwp-header
├── header-topbar (announcement bar / top bar — links-only, CSS loaded separately)
├── header-desktop
│   ├── header-logo (160px max-width, two versions: logo-home [white], logo-main [dark])
│   ├── header-left
│   │   └── main-menu (ul.main-menu__nav)
│   ├── header-right
│   │   ├── search-toggle
│   │   ├── header-account
│   │   ├── wishlist (icon button)
│   │   └── header-cart (icon + count badge)
└── header-mobile (hamburger + search + logo + cart)
```

**Transparent overlay:** Homepage only. Header is `position: absolute` with `z-index: 99`. On scroll (`.sticky` class), background becomes `#ffffff`.

**Top-level navigation items (verified):** Home, Shop, Product, Blog, Featured

---

## 8. Mega Menus

Three mega menu patterns identified:

### Mega Menu Type A — Image Grid (Home)
- 4–8 image tiles in a row, each showing a home design variant
- Width: `750px` custom
- Class: `.menu-dropdown__content--megamenu`

### Mega Menu Type B — Products with Items
- Class: `.megamenu-products`
- Shows product cards inside the dropdown
- Class: `.megamenu-heading` for column titles

### Mega Menu Type C — Blog Posts
- Class: `.megamenu-blog`
- Shows blog article thumbnails + titles

**Position variants:**
- `.width_custom_pos` — custom horizontal positioning
- `.width_custom_pos_right` — right-aligned dropdown

---

## 9. Mobile Navigation

**Trigger:** `<button class="js-menu-mobile btn menu-mobile__btn">` with Feather `menu` icon.
**Container:** `<ul class="menu-mobile__nav">` — off-canvas slide-in panel (inferred from class `.js-drawer`).
**Search on mobile:** Separate `search-toggle` with `content-search-toggle` expand/collapse.
**Visual state of open mobile menu:** HTML captured in DOM but no isolated screenshot. Interaction verified as `js-menu-mobile` triggers drawer class toggle.

---

## 10. Product Card Anatomy

Extracted from `/collections/all` rendered HTML. Class structure:

```
.product-card (hover_style_9)
├── .product-card__image-wrapper (transform)
│   ├── .product-card__image-link
│   │   ├── .product-card__img-visible (lazyload, fade-in)
│   │   └── .product-card__img-hidden (secondary hover image, variant)
│   ├── .product-card__label (sale/new badge)
│   ├── .product-card__quickview (quick-view button, hidden until hover)
│   └── .product-card__quickview.mobile
├── .product-card__content
│   ├── .product-card__review (.product-review — Judge.me widget)
│   ├── .product-card__vendor (brand link)
│   ├── .product-card__name (product title link)
│   ├── .product-card__price (price with compare-at)
│   └── .product-card__buttons
│       ├── .product-card__form (add-to-cart form)
│       └── .product-card__form.mobile
└── .wpb-variants-swatch (size/color swatches on card — confirmed)
    └── .swatch-items (each option)
```

**Image aspect ratio:** Products use width=330/height=390 (portrait, approximately 5:6).  
**Hover effect:** Secondary image fades in (`.product-card__img-hidden` → visible on hover).  
**On-sale label:** `.product-card__on-sale` badge.  
**Sold-out label:** `.product-card__sold-out` badge.

---

## 11. Buttons

| Class | Background | Color | Border | Radius | Usage |
|---|---|---|---|---|---|
| `.btn--add-to-cart` | `#000000` (via `--atc-bg`) | White | None | 0 | Primary ATC |
| `.btn--quickview` | Transparent | Dark | Dark | 0 | Quick view trigger |
| `.btn--secondary-accent` | Accent | White | None | 0 | Pre-order / alternate CTA |
| `.btn-not-found` | — | — | — | 0 | 404 back-to-home |
| Slideshow button (outlined) | Transparent | White | 2px white | 0 | Slide CTA (default) |
| Slideshow button (hover) | `#bd0028` | White | `#bd0028` | 0 | Slide CTA hover state |
| Newsletter submit | Dark | White | None | 0 | Email subscribe |

**Border radius:** 0 (sharp corners) throughout the design — verified across all button types.  
**Letter spacing:** `1.5px` on tab navigation, `0` on most buttons.

---

## 12. Breadcrumbs

Two breadcrumb variants:

| Variant | Class | Background | Color |
|---|---|---|---|
| Image breadcrumb | `.wpbingo-breadcrumbs--image` | Hero image (bg-breadcrumb.webp) | White (`--color-breadcrumb: #ffffff`) |
| Plain breadcrumb | `.wpbingo-breadcrumbs--no-image` | None | Black (`--color-breadcrumb: #000000`) |

**Schema:** `itemscope` / `itemtype="http://schema.org/BreadcrumbList"` applied. Verified on collection, product, blog, and all static pages.

---

## 13. Forms

### Search Form (modal)
- `<input type="text" name="q">` with `type="product"` hidden input
- Predictive search results in `.predictive-search-content`
- Two result zones: products (`.predictive-search-content-product`) and blogs (`.predictive-search-content-blog`)

### Newsletter Form
- Action to Mailchimp URL pattern (`&c=?` JSONP callback)
- Single email input + submit button
- Background color: `--theme-color` (#bd0028)

### Contact Form
- Standard Shopify contact form structure (inferred from page capture)
- Fields: Name, Email, Phone, Message, Submit

### Cart Note
- `.ajaxcart__note-input` — textarea for order notes

### Account Login Form
- `method="post" action="/account/login"` — Shopify endpoint (not for standalone implementation)
- `data-login-with-shop-sign-in="true"`

---

## 14. Footer

**Structure (verified from homepage HTML):**

```
bwp-footer.have-menu-bottom
├── footer_1 (4-column grid)
│   ├── Column 1: "ONLINE HELP" — links: Help Portal, Contact Us, Delivery Information, Click and Collect
│   ├── Column 2: Company links
│   ├── Column 3: Policy links
│   └── Column 4: Newsletter or social
├── footer-bottom (payment icons, copyright)
└── footer-top (above main — logo/description area)
```

**Mobile:** Columns collapse to full-width with accordion toggle behavior (`content-toggle` class).  
**Footer heading size:** 13px / 600 weight / Montserrat.  
**Footer background:** `rgba(0,0,0,0)` (transparent = white body).

---

## 15. Modal and Drawer Patterns

| Component | Class | Trigger | Direction |
|---|---|---|---|
| Cart drawer | `.js-drawer.drawer--right.drawer--has-fixed-footer` | Cart icon click | Right slide-in |
| Search modal | `.search-modal` / `details-modal` | Search icon click | Overlay |
| Quick-view modal | `.countdown-quickview` / `.group-quickview` | Quick-view button | Center overlay |
| Login modal | `#customers-login` anchor | Account icon | Modal overlay |
| Cart confirmation | `.cart-modal` with View Cart / Checkout buttons | Add-to-cart | Top notification or modal |
| Mobile menu | `.menu-mobile__nav` via `.js-menu-mobile` | Hamburger | Left or full-width slide |

---

## 16. Loading, Empty, and Error States

| State | Location | Evidence |
|---|---|---|
| Lazy loading | `lazyload` / `lazyautosizes` / `lazysizes.min.js` classes | Product images, all srcsets |
| Lazy load complete | `.lazyloaded` class | Present in rendered HTML |
| Fade-in effect | `.fade-in` class on images | Transition from lazy load |
| Wishlist empty | `.wishlist_empty` text: "There are no products in wishlist" | Wishlist page HTML |
| 404 error | `.page-not-found__heading` "404" + `.page-not-found__title` | 404 page HTML |
| Search loading | `.predictive-search__loading-state` div | Search modal HTML |
| Pre-order state | Button text "Pre-order" (vs "Add to Cart") | Product page HTML |

---

## 17. Icon System

| Icon Set | File | Usage |
|---|---|---|
| Feather Icons | `cf589ddc0096-feather.ttf` + `261a4757046e-feather.css` | Menu (feather-menu), search (feather-search), close, etc. |
| icomoon | `abfa00de2469-icomoon.ttf` + `da9c9c6d657a-icomoon.css` | Custom product/UI icons |
| FontAwesome | `67ca7a2f2d5a-fontawesome-webfont.woff2` | General icons |
| wpbingo custom | `d84a0472d00c-wpbingo.ttf` + `bca00adbdd17-wpbingo.css` | Theme-specific icons |

All icon fonts are available as local files. No external CDN loading required.

---

## 18. Hover and Focus States

| Element | Hover / Focus Behavior | Evidence |
|---|---|---|
| Navigation links | Underline `::before` pseudo-element + color `#000000` | css-site.css |
| Buttons | `--theme-color` background, white text | Slideshow CSS inline |
| Product card | Secondary image fades in, quick-view button appears | HTML class `.product-card__img-hidden` |
| Footer links | Color changes to `--footer-color-hover` (#bd0028) | CSS variable |
| Tab nav links | Border + color → `#bd0028` | Product tabs section CSS |

**Focus states:** Not explicitly captured from screenshots. WCAG-compliant focus rings must be added in implementation.

---

## Evidence Summary

All values in this document are extracted from one or more of:
- `b2ab86706a52-css-variables.css` (CSS custom properties)
- `e433d0ec4da4-css-site.css` (layout, breakpoints, components)
- `D:\VAPIER_PROJECT\RENDERED_HTML\homepage-desktop.html` (inline styles, structure)
- `D:\VAPIER_PROJECT\RENDERED_HTML\PAGES\collections-all-cb959aec41-desktop.html`
- `D:\VAPIER_PROJECT\RENDERED_HTML\PAGES\products-smok-novo-cartridge-7ce872b085-desktop.html`
- `D:\VAPIER_PROJECT\RENDERED_HTML\PAGES\pages-faqs-84698f803e-desktop.html`
- `D:\VAPIER_PROJECT\RENDERED_HTML\PAGES\pages-wishlist-6d91446e17-desktop.html`
