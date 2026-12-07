# SECURITY AND PERFORMANCE
**Phase 01 — Risk Analysis and Clean Implementation Standards**

---

## 1. Third-Party Tracking Identified in Reference

The following tracking mechanisms were active in the reference capture and must NOT be reproduced in the standalone implementation.

| Script / Mechanism | Source | Type | Action |
|---|---|---|---|
| Shopify Web Pixel | `web-pixels-manager` iframe + sandbox | Custom pixel tracking (Shopify) | Exclude entirely |
| `shop_events_listener` | `shopifycloud` CDN | Shopify storefront events | Exclude entirely |
| `storefront/origin_trials` | `shopifycloud` CDN | Chrome Origin Trials tracking | Exclude entirely |
| `storefront/webmcp` | `shopifycloud` CDN | Shopify MCP framework | Exclude entirely |
| `storefront/load_feature` | `shopifycloud` CDN | Feature detection + telemetry | Exclude entirely |
| `shopify_common` | `shopifycloud` CDN | Shopify general analytics helpers | Exclude entirely |
| `booster-page-speed-optimizer.js` | `cdn.shopify.com` | Third-party Shopify app (PageFly) | Exclude entirely |
| `bugsnag.min.js` | `d2wy8f7a9ursnm.cloudfront.net` | Error tracking service | Exclude entirely |
| Google Analytics (`_ga`, `analytics`) | In-page script references | Web analytics | Present in page variables — do not include; add only with explicit consent framework |
| Shopify `g-consent` | Consent management reference | Privacy compliance | Referenced in DOM — no implementation detail captured |

**Verification:** `window._ga`, `GoogleAnalytics`, `pixel`, `tracking` patterns found in homepage HTML. No UA-XXXXXXX or G-XXXXXXX ID was exposed in the rendered HTML (IDs are likely injected by server-side Liquid — not captured). Shopify web pixel sandbox confirmed in DOM as iframe with `src` pointing to `web-pixel-shopify-custom-pixel@0540/sandbox/modern/`.

---

## 2. Shopify-Specific Scripts to Exclude

These scripts are platform infrastructure and are both proprietary and non-functional outside Shopify:

| Script | File | Reason to Exclude |
|---|---|---|
| `checkouts/internal/preloads.js` | Server-generated | Shopify checkout preload — Shopify-only |
| `/services/javascripts/countries.js` | Server-generated | Locale-specific — Shopify-only |
| `shopifycloud/storefront/*` | CDN | Shopify platform scripts |
| `web-pixels@.../sandbox/` | CDN iframe | Custom pixel sandbox |

---

## 3. Sensitive Data in Reference Capture

Review of rendered HTML confirms the following **were NOT exposed** in the capture:

| Data Type | Status |
|---|---|
| Customer session tokens | ✅ Not present (storage values redacted per REA policy) |
| API keys | ✅ Not found in DOM |
| Payment credentials | ✅ Not present |
| Customer emails or PII | ✅ Not present |
| Admin tokens | ✅ Not present |

The REA analysis confirms: `"values_redacted": true` for all storage (localStorage, sessionStorage, IndexedDB). No sensitive session state was captured.

**Shopify preview theme IDs** (`preview_theme_id=NNNNNN`) appear throughout the URL inventory. These are Shopify theme editor IDs with no security value outside the authenticated session. They must not appear in any final implementation URLs.

---

## 4. Proprietary Code and License Risks

| Asset | Risk | Mitigation |
|---|---|---|
| `wpbingo.js` (230 KB) | Proprietary WPBingo theme — not usable | Reimplement all required interactions independently |
| `wpbingo.ttf` icon font | Proprietary WPBingo font | Replace with Feather Icons + Heroicons |
| `css-site.css`, `css-product.css`, etc. | Proprietary WPBingo CSS | Use only as design reference; author new CSS |
| Judge.me JS/CSS (6 files) | Proprietary SaaS app | Build a minimal static review component |
| Product/lifestyle images | May be WPBingo demo stock | Use only as layout reference; replace with licensed originals |
| Background video (.mp4) | WPBingo demo content | Replace with Pexels/Coverr royalty-free video |
| Logo PNGs (`logo.png`, `logo-white.png`) | WPBingo demo assets | Create new SVG logo |

---

## 5. Obsolete or Unsafe Libraries

| Library | Issue | Recommendation |
|---|---|---|
| jQuery 1.9.1 (`jquery-1.9.1.min.js`) | EOL since 2016, multiple known XSS vulnerabilities | Do not include — use vanilla JS or jQuery 3.7+ only if necessary |
| jQuery 3.5.1 | Minor CVEs patched in later versions | Use 3.7.x if jQuery is needed; prefer vanilla JS |
| `jquery.tmpl.min.js` | jQuery Templates — deprecated, unmaintained | Do not include; use native template literals |
| `handlebars.min.js` | Only needed for Judge.me widgets | Exclude with Judge.me; use template literals instead |
| `lodash.min.js` | Loaded for Judge.me only | Exclude with Judge.me; use native Array/Object methods |
| `velocity.min.js` | Animation library — superseded by CSS transitions | Replace with CSS `transition` and `animation` |
| `enquire.min.js` | Media query JS — superseded by `window.matchMedia` | Replace with native `matchMedia` |
| `jquery.countdown.js` | jQuery-dependent countdown | Rewrite as a ~20-line vanilla JS countdown function |

---

## 6. External Request Inventory (Reference Site)

The reference homepage loads resources from these external origins:

| Origin | Purpose | Action |
|---|---|---|
| `wpbingo-vapier.myshopify.com` | Theme CDN (all theme assets) | Self-host in FINAL_WEBSITE |
| `cdn.shopify.com` | Shopify CDN (extensions, fonts) | Exclude Shopify-specific; self-host fonts |
| `fonts.googleapis.com` | Google Fonts loader CSS | Self-host WOFF2 files (already downloaded) |
| `fonts.gstatic.com` | Google Fonts WOFF2 files | Self-host (already downloaded) |
| `ajax.aspnetcdn.com` | jQuery Templates CDN | Exclude |
| `d2wy8f7a9ursnm.cloudfront.net` | Bugsnag CDN | Exclude entirely |
| `public-images.judge.me` | Judge.me images (checkmark SVG) | Exclude; replace with inline SVG |

**Target for FINAL_WEBSITE:** Zero external requests at runtime. All assets self-hosted.

---

## 7. Content Security Policy (CSP) Plan

For the standalone implementation, a strict CSP can be applied since no third-party scripts are needed:

```
Content-Security-Policy:
  default-src 'self';
  script-src 'self';
  style-src 'self';
  font-src 'self';
  img-src 'self' data:;
  media-src 'self';
  frame-src 'none';
  object-src 'none';
```

If a newsletter form connects to Mailchimp, `form-action` will need to allow that endpoint explicitly.

---

## 8. Performance Targets

### Core Web Vitals Targets

| Metric | Target | Strategy |
|---|---|---|
| LCP (Largest Contentful Paint) | < 2.5s | Preload hero image, defer non-critical CSS |
| FID / INP (Interaction to Next Paint) | < 200ms | Vanilla JS, no jQuery in critical path |
| CLS (Cumulative Layout Shift) | < 0.1 | Width/height on all images, no font FOIT |
| FCP (First Contentful Paint) | < 1.5s | Inline critical CSS for above-the-fold |
| TTFB | < 600ms | Static files, no server processing |

### Page Weight Targets

| Resource Type | Current Reference | Target (FINAL_WEBSITE) |
|---|---|---|
| HTML per page | ~148 KB (avg rendered) | < 50 KB |
| CSS (all) | ~986 KB | < 100 KB (minified, per page) |
| JS (all) | ~1,500 KB | < 150 KB (minified, per page) |
| Fonts | ~200 KB | < 100 KB (subset WOFF2) |
| Images (above fold) | ~8.53 MB total library | < 500 KB per page (optimized) |
| Video | 1.88 MB | < 2 MB (use `preload="none"`) |

---

## 9. Accessibility Acceptance Criteria

| Criterion | Standard | Requirement |
|---|---|---|
| Color contrast (text on bg) | WCAG 2.1 AA | ≥ 4.5:1 for normal text |
| Color contrast (large text) | WCAG 2.1 AA | ≥ 3:1 |
| `#bd0028` on `#ffffff` | Computed | Contrast ratio ≈ 5.9:1 ✅ |
| `#868686` on `#ffffff` | Computed | Contrast ratio ≈ 3.6:1 — fails AA for small text ⚠️ |
| Keyboard navigation | WCAG 2.1 | All interactive elements reachable by Tab |
| Focus visible | WCAG 2.1 AA | Visible focus ring on all focusable elements |
| Alt text | WCAG 2.1 | All `<img>` tags have descriptive `alt` attributes |
| Form labels | WCAG 2.1 | All inputs have associated `<label>` |
| ARIA | WCAG 2.1 | Modals use `role="dialog"`, `aria-modal="true"`, `aria-labelledby` |
| Landmark regions | WCAG 2.1 | `<header>`, `<main>`, `<nav>`, `<footer>`, `<aside>` used correctly |
| Skip link | WCAG 2.1 AA | "Skip to main content" link at top of page |
| Heading hierarchy | WCAG 2.1 | No skipped heading levels |
| Responsive text | WCAG 1.4.4 | Text resizable to 200% without loss of content |

**Identified issue:** `--text-color: #868686` on `#ffffff` background yields ~3.6:1 contrast — below the 4.5:1 AA threshold for body text. Use `#767676` (minimum passing) or darken to `#696969` for all body-copy contexts in the implementation.

---

## 10. Image Optimization Plan

| Format | Current | Target |
|---|---|---|
| Product images | .webp (mixed quality) | .webp with quality 80, responsive srcset |
| Hero/banner images | .webp | .webp with quality 85, 1920px max-width |
| Thumbnails | .webp | .webp with quality 75, max 400px |
| Icons | TTF/font | SVG inline or SVG sprite |
| Logo | PNG | SVG |

Lazy load all images below the fold. Preload the LCP hero image:
```html
<link rel="preload" as="image" href="/assets/images/hero-slide-1.webp" fetchpriority="high">
```

---

## 11. JavaScript Security Practices

| Practice | Requirement |
|---|---|
| No `eval()` | Forbidden in all custom JS |
| No `innerHTML` with user input | Sanitize before DOM insertion |
| No `document.write` | Forbidden |
| XSS prevention | Escape all user-generated strings before rendering |
| Prototype pollution | Avoid deep merge of untrusted objects |
| localStorage values | Never execute — treat as data only |
| Form inputs | Validate client-side (UX) and server-side (Shopify handles on conversion) |
| CSP nonces | Use nonces for any inline scripts that cannot be avoided |

---

## 12. Implementation Security Checklist

- [ ] Zero external script requests at runtime
- [ ] Zero tracking pixels or beacons
- [ ] No `preview_theme_id` params in any links
- [ ] No Shopify session tokens, API keys, or customer data
- [ ] All proprietary assets replaced with original or licensed alternatives
- [ ] `rel="noopener noreferrer"` on all `target="_blank"` links
- [ ] Form action URLs are placeholder/self for standalone phase
- [ ] Subresource Integrity (SRI) on any CDN assets retained (none planned)
- [ ] Age verification gate implemented (vape product category)
- [ ] Cookie banner placeholder for future compliance
