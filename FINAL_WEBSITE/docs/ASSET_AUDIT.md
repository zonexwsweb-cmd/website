# ASSET AUDIT
**Phase 01 — Asset Dependency and Licensing Analysis**

---

## 1. Asset Summary

| Category | Count | Available | Missing | Local Path |
|---|---|---|---|---|
| IMAGES | 348 | 348 | 0 | `D:\VAPIER_PROJECT\IMAGES\` |
| CSS | 41 | 41 | 0 | `D:\VAPIER_PROJECT\CSS\` |
| JAVASCRIPT | 35 | 32 | 3 | `D:\VAPIER_PROJECT\JAVASCRIPT\` |
| FONTS | 7 | 7 | 0 | `D:\VAPIER_PROJECT\FONTS\` |
| VIDEOS | 1 | 1 | 0 | `D:\VAPIER_PROJECT\VIDEOS\` |
| **Total** | **432** | **429** | **3** | |

---

## 2. Image Assets

### Format Distribution

| Format | Count | Notes |
|---|---|---|
| .webp | 319 | Primary format — all product, section, banner images |
| .png | 5 | UI images, screenshots |
| .jpg | 18 | Legacy product images |
| .svg | 6 | Icons, logos |

### Naming Convention

All downloaded images use the pattern: `{sha256-prefix}-{original-filename}.{ext}`

Example: `154C3427...--4.webp`, `9D76502...-bg-breadcrumb_jpg.webp`

### Key Images Identified

| Local File | Purpose | Usage |
|---|---|---|
| `9D76502...-bg-breadcrumb_jpg.webp` | Breadcrumb hero background | Collection, product, blog, static pages |
| `1-20.webp` series | Home design variant thumbnails | Mega menu Home dropdown |
| Product `.webp` series | Product images | Product cards + detail pages |
| `bg-*.webp` files | Section backgrounds | Background image section |

### Duplicate Images (Content-Identical)

15 sets identified — all are responsive-size variants or megamenu thumbnails captured twice. No corruption.

### Logo Assets

`logo-white.png` and `logo.png` are served from `//wpbingo-vapier.myshopify.com/cdn/shop/files/` and are **not in the IMAGES folder**. They are proprietary theme assets.

**Replacement plan:** Create a new SVG/PNG logo for FINAL_WEBSITE. The word "Vapier" in Audiowide Regular font is the brand identity — an SVG text-based logo can be created with the same typeface without using the proprietary PNG.

---

## 3. Font Assets

| Local File | Font Name | Format | License | Usage |
|---|---|---|---|---|
| `6e9b8a1fd695-Audiowide-Regular.ttf` | Audiowide Regular | TTF | Google Fonts OFL | Brand headings, newsletter |
| `caa72ea0843e-JTUQjIg1_...woff2` | Montserrat (variable) | WOFF2 | Google Fonts OFL | Body, all UI text |
| `3dac51d0c0ab-JTUSjIg1_...woff2` | Montserrat italic (variable) | WOFF2 | Google Fonts OFL | Italic body text |
| `67ca7a2f2d5a-fontawesome-webfont.woff2` | FontAwesome | WOFF2 | SIL OFL 1.1 (icons) + MIT (CSS) | General icons |
| `cf589ddc0096-feather.ttf` | Feather Icons | TTF | MIT License | UI icons (menu, search, etc.) |
| `abfa00de2469-icomoon.ttf` | icomoon custom | TTF | Generated set — license depends on included icons | Custom UI icons |
| `d84a0472d00c-wpbingo.ttf` | wpbingo custom | TTF | **Proprietary — WPBingo theme asset** | Theme-specific icons |

### Font Licensing Analysis

| Font | License | Use in Implementation |
|---|---|---|
| Audiowide Regular | OFL (Open Font License) | ✅ Free to use — load from Google Fonts or self-host downloaded file |
| Montserrat | OFL | ✅ Free to use — load from Google Fonts or self-host |
| FontAwesome (v4 WOFF2) | SIL OFL 1.1 + MIT | ✅ Free to use with attribution |
| Feather Icons | MIT | ✅ Free to use |
| icomoon custom set | Requires audit | ⚠️ Depends on which icon sets were bundled — standard sets are permissive; replace with Feather or similar |
| wpbingo.ttf | **Proprietary** | ❌ Do not use — replace all `icon-wpbingo-*` references with Feather Icons or Heroicons |

**Recommendation:** Replace `wpbingo.ttf` with Feather Icons or Heroicons for all custom icons. Replace icomoon with the same unless it uses only open icon sets (Entypo, FontAwesome subset — both OFL).

---

## 4. CSS Assets

### Primary Stylesheets

| Local File | Original Name | Size (KB) | Purpose |
|---|---|---|---|
| `e433d0ec4da4-css-site.css` | css-site.css | 215.3 | Master stylesheet — layout, components, utilities |
| `01663db66807-bootstrap.min.css` | bootstrap.min.css | 156.6 | Bootstrap 4/5 grid + components |
| `03b5c373f0c2-css-product.css` | css-product.css | 125.1 | Product detail page styles |
| `efa37afacacb-vendor.css` | vendor.css | 105.7 | Third-party component CSS bundle |
| `586b89ce1294-css-collection.css` | css-collection.css | 93.4 | Collection/filter page styles |
| `36b41ce51faf-widget_v3_base.css` | widget_v3_base.css | 48.9 | Judge.me review widget base |
| `fdce246514b0-css-section.css` | css-section.css | 42.4 | Homepage section styles |
| `31955f74e515-widget_v3_form.css` | widget_v3_form.css | 40.5 | Judge.me form widget |
| `abe9c70c141a-widget_v3_main.css` | widget_v3_main.css | 39.4 | Judge.me main widget |
| `bafa156c83f2-css-blog.css` | css-blog.css | 31.4 | Blog listing and article styles |
| `11598d43b545-widget_v3_media.css` | widget_v3_media.css | 14.6 | Judge.me media widget |
| `7cecabdd1aa5-css-effect.css` | css-effect.css | 13.2 | Transition/animation effects |
| `261a4757046e-feather.css` | feather.css | 11.2 | Feather icon declarations |
| `d8fe41562c10-css-cart-page.css` | css-cart-page.css | 9.7 | Cart page styles |

### Section-Specific CSS (smaller files)

| Original Name | Size (KB) | Purpose |
|---|---|---|
| css-section-slideshow.css | 8.4 | Hero slideshow |
| css-section-contact.css | 4.1 | Contact page |
| css-variables.css | 1.2 | CSS custom properties (design tokens) |
| css-font.css | 0.2 | @font-face declarations |
| (etc. — 27 more section files) | 0.4–3.4 | Per-section styles |

### CSS Licensing

| File | Source | License |
|---|---|---|
| bootstrap.min.css | Bootstrap v4/5 | MIT ✅ |
| css-site.css, css-product.css, etc. | WPBingo Vapier theme | **Proprietary** — cannot copy verbatim |
| vendor.css | Third-party bundle | Mixed — components within are open source |
| widget_v3_*.css | Judge.me | Proprietary — do not copy |
| feather.css | Feather Icons | MIT ✅ |
| photoswipe.css | PhotoSwipe | MIT ✅ |

**Implementation approach:** Use CSS files only as reference for understanding the design system. All CSS in FINAL_WEBSITE must be independently authored.

---

## 5. JavaScript Assets

### Primary Scripts

| Local File | Original Name | Size (KB) | Purpose | License |
|---|---|---|---|---|
| `e0059c98b08e-b517eed15...js` | (web pixel bundle) | 310.0 | Shopify web pixel tracking | **Proprietary / Do not use** |
| `1c93b5ffc589-wpbingo.js` | wpbingo.js | 230.4 | Theme core JavaScript | **Proprietary** |
| `5822f1319797-widget_write_review.js` | widget_write_review_modal.js | 147.4 | Judge.me review modal | **Proprietary** |
| `805fa3fcf082-widget_base.js` | widget_base.js | 143.2 | Judge.me widget base | **Proprietary** |
| `b71923784f23-widget_form.js` | widget_form.js | 134.1 | Judge.me widget form | **Proprietary** |
| `5ee274465b83-vendor.js` | vendor.js | 101.5 | Third-party JS bundle | Mixed |
| `609989a94b95-jquery-1.9.1.min.js` | jquery-1.9.1.min.js | 90.5 | jQuery 1.9.1 (legacy) | MIT ✅ |
| `f9341718b2b5-jquery-3.5.1.min.js` | jquery-3.5.1.min.js | 87.4 | jQuery 3.5.1 | MIT ✅ |
| `0b3f9249d998-widget_common.js` | widget_common.js | 75.8 | Judge.me common | **Proprietary** |
| `88835b3325dc-handlebars.min.js` | handlebars.min.js | 73.5 | Handlebars templating | MIT ✅ |
| `7c7e4b7b1eed-lodash.min.js` | lodash.min.js | 71.7 | Lodash utility library | MIT ✅ |
| `575344414025-widget_media.js` | widget_media.js | 68.2 | Judge.me media | **Proprietary** |
| `43aff6e331d9-slick.js` | slick.js | 50.0 | Slick carousel | MIT ✅ |
| `0a83003556a2-bugsnag.min.js` | bugsnag.min.js | 43.0 | Error tracking (Bugsnag) | **Do not use — 3rd party tracking** |
| `596286cd0430-velocity.min.js` | velocity.min.js | 33.0 | Velocity.js animation | MIT ✅ |
| `1a5dfd65f47f-photoswipe.min.js` | photoswipe.min.js | 31.2 | PhotoSwipe gallery | MIT ✅ |
| `6c5c8d2c3736-lazysizes.min.js` | lazysizes.min.js | 26.7 | Lazy loading images | MIT ✅ |
| `ea87de55e601-widget_main.js` | widget_main.js | 26.3 | Judge.me main | **Proprietary** |
| `7736efbb5872-currencies.js` | currencies.js | 21.1 | Multi-currency (theme) | WPBingo theme |
| `005046655888-facets.js` | facets.js | 20.9 | Collection filter facets | WPBingo theme |
| `2ae8f10af71a-standard-actions.js` | standard-actions.js | 11.1 | Standard form actions | WPBingo theme |
| `815a8e48e739-loader.js` | loader.js | 9.7 | Judge.me loader | Proprietary |
| `336f1b970766-predictive-search.js` | predictive-search.js | 5.7 | Predictive search | WPBingo theme |
| `a448bfa8db01-jquery.countdown.js` | jquery.countdown.js | 5.0 | Countdown timer | MIT ✅ |
| `61320596ac8e-360imagerotate.js` | 360imagerotate.js | 5.0 | 360° product image | Likely MIT |
| `8ad8367e3180-recent-product.min.js` | recent-product.min.js | 4.4 | Recent products (LS) | WPBingo theme |
| `1ba4f878ed6b-enquire.min.js` | enquire.min.js | 3.0 | Media query JS | MIT ✅ |
| `e1004858ab32-booster-page-speed.js` | booster-page-speed-optimizer.js | 2.0 | Third-party speed optimizer | **Proprietary / Do not use** |
| `3fba9389203f-image.zoom.js` | image.zoom.js | 1.7 | Image zoom | MIT ✅ |
| `b65ba65dd418-debounce.js` | debounce.js | 0.2 | Debounce utility | MIT ✅ |

### Missing JS Assets (Shopify server-side)

| URL | Reason Missing |
|---|---|
| `/cart.js` | Shopify Cart API — dynamic JSON endpoint |
| `/services/javascripts/countries.js` | Server-generated per locale |
| `/services/javascripts/currencies.js` | Server-generated per session |

### Third-Party Scripts Requiring Exclusion

| Script | Reason |
|---|---|
| Shopify web pixel bundle | Proprietary tracking — do not include |
| `bugsnag.min.js` | Third-party error tracking — do not include |
| `booster-page-speed-optimizer.js` | Third-party Shopify app — do not include |
| Judge.me widget scripts (5 files) | Proprietary review app — replace with standalone implementation |
| Shopify storefront/shopify_common scripts | Shopify CDN platform scripts — not applicable to standalone HTML |

---

## 6. Video Assets

| Local File | Size (MB) | Usage | License |
|---|---|---|---|
| `f2932538ec3c-f2ba02c616d24a408b2bc9244413915a.HD-720p-3.0Mbps-31440701.mp4` | 1.88 | Homepage background video (background image section) | **Proprietary — WPBingo theme demo content** |

**Replacement plan:** Source a royalty-free vape/lifestyle background video from Pexels, Pixabay, or Coverr. Do not use the captured video in the final implementation.

---

## 7. URL-to-Local File Mapping (Critical Assets)

| Remote URL Pattern | Local File | Category |
|---|---|---|
| `.../css-site.css?v=...` | `e433d0ec4da4-css-site.css` | CSS |
| `.../css-variables.css?v=...` | `b2ab86706a52-css-variables.css` | CSS |
| `.../css-product.css?v=...` | `03b5c373f0c2-css-product.css` | CSS |
| `.../css-collection.css?v=...` | `586b89ce1294-css-collection.css` | CSS |
| `.../bootstrap.min.css?v=...` | `01663db66807-bootstrap.min.css` | CSS |
| `.../wpbingo.js?v=...` | `1c93b5ffc589-wpbingo.js` | JS |
| `.../slick.js?v=...` | `43aff6e331d9-slick.js` | JS |
| `.../lazysizes.min.js?v=...` | `6c5c8d2c3736-lazysizes.min.js` | JS |
| `.../photoswipe.min.js?v=...` | `1a5dfd65f47f-photoswipe.min.js` | JS |
| `fonts.gstatic.com/s/montserrat/v31/...` | `caa72ea0843e-JTUQjIg1_...woff2` | Font |
| `fonts.gstatic.com/s/montserrat/v31/...` | `3dac51d0c0ab-JTUSjIg1_...woff2` | Font |
| `.../Audiowide-Regular.ttf` | `6e9b8a1fd695-Audiowide-Regular.ttf` | Font |
| `.../icomoon.ttf` | `abfa00de2469-icomoon.ttf` | Font |
| `.../feather.ttf` | `cf589ddc0096-feather.ttf` | Font |
| `...HD-720p...mp4` | `f2932538ec3c-...mp4` | Video |

---

## 8. Assets Requiring Replacement

| Asset | Issue | Replacement Plan |
|---|---|---|
| `logo-white.png` | Proprietary — not downloaded | Create SVG text logo "Vapier" in Audiowide Regular |
| `logo.png` | Proprietary — not downloaded | Same as above (dark variant) |
| `wpbingo.ttf` | Proprietary icon font | Replace with Feather Icons + Heroicons |
| Judge.me JS/CSS (6 files) | Proprietary review app | Build a standalone static review component |
| Background video (.mp4) | Proprietary demo content | Replace with Pexels/Coverr royalty-free video |
| Product images (webp) | May be stock images used under theme license | Use only for layout reference; replace with original or licensed product photos |
| Bugsnag, Booster scripts | Third-party tracking/apps | Exclude entirely |
| Shopify CDN scripts | Shopify-specific platform code | Exclude; reimplement necessary functions |

---

## 9. Assets Safe to Reference

The following asset categories are safe to use as implementation references (design patterns, dimensions, color values), but code/files must be independently rewritten:

- CSS files (read for design system values, not copied)
- Rendered HTML (read for structure, not copied verbatim)
- Screenshots (layout reference)
- Font files: Audiowide, Montserrat, Feather, FontAwesome (all OFL/MIT)
