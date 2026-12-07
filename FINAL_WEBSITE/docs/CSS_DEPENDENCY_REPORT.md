# CSS DEPENDENCY REPORT
**Phase 01 — Stylesheet Architecture Analysis**

---

## 1. CSS Loading Architecture

The reference site loads CSS in two layers:

### Layer 1 — Global (all pages, in `<head>`)
Linked in the page `<head>` from the theme CDN:

| Load Order | File | Purpose |
|---|---|---|
| 1 | `css-variables.css` | CSS custom properties (design tokens) |
| 2 | `icomoon.css` | icomoon icon font declarations |
| 3 | `feather.css` | Feather icon font declarations |
| 4 | `wpbingo.css` | Base theme resets + wpbingo icon font |
| 5 | `css-effect.css` | Transition and animation utilities |
| 6 | `css-site.css` | Master layout, components, utilities |
| 7 | `css-font.css` | @font-face declarations (Audiowide) |
| 8 | `css-header-campar.css` | Header layout variant |
| 9 | `css-header-topbar.css` | Top announcement bar |
| 10 | `vendor.css` | Third-party bundled CSS |
| 11 | `bootstrap.min.css` | Bootstrap grid + UI components |

### Layer 2 — Section/Page specific (lazy-loaded via `<link>` in section HTML)
Each Shopify section loads its own CSS inline. The pattern is:
```html
<link href="...css-section-slideshow.css?v=..." rel="stylesheet" type="text/css" media="all">
```

| File | Pages Using It |
|---|---|
| `css-section-slideshow.css` | Homepage |
| `css-section-two-banner.css` | Homepage |
| `css-section-title.css` | Homepage, collection |
| `css-section-collection-image.css` | Homepage |
| `css-section-banner.css` | Homepage, collections |
| `css-section-background-image.css` | Homepage |
| `css-section-product-tab.css` | Homepage |
| `css-section-product-list.css` | Homepage, collections |
| `css-section-three-banner.css` | Homepage |
| `css-section-single-banner.css` | Homepage |
| `css-section-brands.css` | Homepage |
| `css-section-newsletter.css` | Homepage |
| `css-section-contact.css` | Contact page |
| `css-about-single-banner.css` | About page |
| `css-about-newsletter.css` | About page |
| `css-about-policy.css` | About page |
| `css-about-testimonials.css` | About page |
| `css-section-ourteam.css` | About page |
| `css-cart-page.css` | Cart page |
| `css-blog.css` | Blog listing and article pages |
| `css-product.css` | Product detail pages |
| `css-collection.css` | Collection listing pages |
| `photoswipe.css` | Product pages (lightbox) |

### Layer 3 — Third-party App CSS
Loaded from `cdn.shopify.com/extensions/judgeme-*/`:

| File | Purpose |
|---|---|
| `widget_v3_base.css` | Judge.me review widget base |
| `widget_v3_form.css` | Judge.me write-review form |
| `widget_v3_main.css` | Judge.me main listing |
| `widget_v3_media.css` | Judge.me media uploads |
| `shopify_v2.css` | Judge.me Shopify integration |

---

## 2. CSS Custom Property Dependencies

All custom properties are declared on `body {}` in `css-variables.css`. Every component in the design system depends on this file being loaded first.

### Critical Dependencies

```css
/* Any component using brand color depends on: */
--theme-color: #bd0028;
--hover-color: #bd0028;
--secondary-color: #ff9600;

/* Any text component depends on: */
--text-color: #868686;
--gray-dark: #000000;
--font-family-base: Montserrat;
--font-size-base: 14px;

/* Header-specific overlay (homepage only): */
/* Applied via inline <style> targeting body.template-index .bwp-header:not(.sticky) */
```

---

## 3. Bootstrap Usage

The site uses Bootstrap primarily for:
- Grid system (`.container`, `.row`, `.col-*`)
- Utility classes (`.d-none`, `.d-flex`, `.overflow-hidden`)
- Display classes
- Some form baseline styles

Bootstrap is **not** used for:
- Modals (custom drawer/modal system)
- Navbar (custom `main-menu` system)
- Carousels (Slick.js used instead)
- Buttons (fully custom)
- Cards (fully custom product cards)

**Bootstrap version:** Likely v4.x (`.d-none`, not v5's `.d-block` patterns confirm v4 origin, but `col-` prefix without `col-sm-` on some classes suggests mixed usage).

---

## 4. Inline Styles Pattern

The reference site uses heavy inline `<style>` blocks inside each Shopify section. These encode per-instance configuration values:

```html
<style data-shopify="">
  #shopify-section-{id} .product-tabs__nav-link {
    font-size: 18px;
    color: #000000;
  }
</style>
```

This pattern creates highly specific CSS that overrides global styles. In the standalone implementation, these should be:
1. Converted to CSS custom properties where the value is variable
2. Extracted into a component-scoped CSS module
3. Never replicated as inline `<style>` blocks in static HTML

---

## 5. CSS Specificity Issues to Resolve

| Issue | Detail | Resolution |
|---|---|---|
| Section ID specificity | `#shopify-section-{uuid}` selectors have high specificity | Replace with BEM class selectors |
| Inline style blocks | `<style data-shopify="">` per section | Convert to CSS variables or classes |
| `!important` usage | Present in `vendor.css` and some overrides | Audit and remove where possible |
| Bootstrap + custom duplication | Both define `.row`, `.container` | Use Bootstrap only for grid, custom for components |
| Two jQuery versions | 1.9.1 and 3.5.1 both present | Use only 3.5.1 or switch to vanilla JS |

---

## 6. Lazy-loaded CSS Pattern

Shopify sections lazy-load their own CSS using `<link rel="stylesheet">` inside the section HTML rather than the `<head>`. This causes FOUC (flash of unstyled content) in the reference site.

**Implementation recommendation:** Consolidate all section CSS into a single bundled stylesheet per page type, loaded from `<head>`.

---

## 7. External CSS Dependencies

| URL | Purpose | Status |
|---|---|---|
| `fonts.googleapis.com/css2?family=Montserrat:...` | Google Fonts loader | Requires internet — self-host in standalone |
| `fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:...` | Google Fonts loader | Requires internet — self-host or exclude |
| `cdn.shopify.com/extensions/.../judgeme-*/...` | Judge.me CSS | Proprietary — replace entirely |
| `ajax.aspnetcdn.com/.../jquery.tmpl.min.js` | jQuery Templates | Available locally: `0ca173bda082-jquery.tmpl.min.js` |

---

## 8. CSS File Size Budget

| Group | Total Size | % of CSS |
|---|---|---|
| Core theme CSS (site, product, collection, section) | 476 KB | 48% |
| Bootstrap | 157 KB | 16% |
| Judge.me widgets | 143 KB | 15% |
| Vendor bundle | 106 KB | 11% |
| Blog CSS | 31 KB | 3% |
| Remaining section CSS | 73 KB | 7% |
| **Total** | **~986 KB** | 100% |

**Implementation target:** Standalone CSS should deliver under 100 KB per page (compressed) by:
- Removing Judge.me CSS (replace with minimal custom CSS)
- Removing Bootstrap (replace with custom grid)
- Consolidating section CSS into page-level files
- Removing unused vendor CSS

---

## 9. Implementation CSS Architecture

For the independent implementation:

```
FINAL_WEBSITE/assets/css/
├── variables.css        (design tokens — mirrors css-variables.css values)
├── reset.css            (modern CSS reset)
├── typography.css       (font declarations, type scale)
├── layout.css           (grid, container, breakpoints)
├── components/
│   ├── header.css
│   ├── navigation.css
│   ├── footer.css
│   ├── product-card.css
│   ├── buttons.css
│   ├── forms.css
│   ├── breadcrumbs.css
│   ├── modals.css
│   ├── drawers.css
│   └── icons.css
├── pages/
│   ├── home.css
│   ├── collection.css
│   ├── product.css
│   ├── blog.css
│   ├── cart.css
│   ├── wishlist.css
│   ├── about.css
│   ├── contact.css
│   ├── faq.css
│   └── 404.css
└── vendor/
    ├── slick.css        (MIT — usable)
    └── photoswipe.css   (MIT — usable)
```

---

## 10. Font Loading Strategy

**Current (reference):** Google Fonts `<link>` in `<head>` — requires external request.

**Implementation approach:**
```css
/* Self-hosted, in typography.css */
@font-face {
  font-family: 'Montserrat';
  src: url('../fonts/montserrat-variable.woff2') format('woff2');
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'Audiowide';
  src: url('../fonts/Audiowide-Regular.ttf') format('truetype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
```

Montserrat variable WOFF2 files are already available in `D:\VAPIER_PROJECT\FONTS\` from Google Fonts. The downloaded files can be self-hosted. `font-display: swap` will be added for performance.
