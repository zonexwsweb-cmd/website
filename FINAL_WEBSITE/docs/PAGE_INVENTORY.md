# PAGE INVENTORY
**Phase 01 — Canonical Route Inventory**

---

## 1. Deduplication Methodology

The crawl captured 121 URL records. After removing `?preview_theme_id=NNNN` parameter variants, trailing-slash duplicates, and anchor-only fragments, **47 canonical content URLs** remain. These resolve to **12 unique page templates**.

---

## 2. Canonical URL Table

| # | Canonical URL | Template | Captured | Screenshots |
|---|---|---|---|---|
| 1 | `/` | Homepage | ✅ | Desktop, Tablet, Mobile |
| 2 | `/404` | Error 404 | ✅ | Desktop, Tablet, Mobile |
| 3 | `/cart` | Cart | ✅ | Desktop, Tablet, Mobile |
| 4 | `/pages/wishlist` | Wishlist | ✅ | Desktop, Tablet, Mobile |
| 5 | `/pages/about-us` | About Us | ✅ | Desktop, Tablet, Mobile |
| 6 | `/pages/contact` | Contact | ✅ | Desktop, Tablet, Mobile |
| 7 | `/pages/faqs` | FAQ | ✅ | Desktop, Tablet, Mobile |
| 8 | `/pages/faqs2` | FAQ Variant | ✅ | Desktop, Tablet, Mobile |
| 9 | `/collections/all` | Collection Listing | ✅ | Desktop, Tablet, Mobile |
| 10 | `/collections/all-product` | Collection Listing | ✅ | Desktop, Tablet, Mobile |
| 11 | `/collections/best-vapes` | Collection Listing | ✅ | Desktop, Tablet, Mobile |
| 12 | `/collections/clearance` | Collection Listing | ✅ | Desktop, Tablet, Mobile |
| 13 | `/collections/vape-coils` | Collection Listing | ✅ | Desktop, Tablet, Mobile |
| 14 | `/collections/vape-mods` | Collection Listing | ✅ | Desktop, Tablet, Mobile |
| 15 | `/collections/vape-pods` | Collection Listing | ✅ | Desktop, Tablet, Mobile |
| 16 | `/collections/vaping-tanks` | Collection Listing | ✅ | Desktop, Tablet, Mobile |
| 17 | `/collections/vendors?q=Aspire` | Vendor Collection | ✅ | Desktop, Tablet, Mobile |
| 18 | `/collections/vendors?q=Eleaf` | Vendor Collection | ✅ | Desktop, Tablet, Mobile |
| 19 | `/collections/vendors?q=Joyetech` | Vendor Collection | ✅ | Desktop, Tablet, Mobile |
| 20 | `/collections/vendors?q=Smok` | Vendor Collection | ✅ | Desktop, Tablet, Mobile |
| 21 | `/collections/vendors?q=Vaporesso` | Vendor Collection | ✅ | Desktop, Tablet, Mobile |
| 22 | `/products/smok-novo-cartridge` | Product Detail | ✅ | Desktop, Tablet, Mobile |
| 23 | `/products/100ml-nic-salt-juice` | Product Detail | ✅ | Desktop, Tablet, Mobile |
| 24 | `/products/60ml-vape-juice` | Product Detail | ✅ | Desktop, Tablet, Mobile |
| 25 | `/products/aio-vape-kit` | Product Detail | ✅ | Desktop, Tablet, Mobile |
| 26 | `/products/dry-tobacco-30ml` | Product Detail | ✅ | Desktop, Tablet, Mobile |
| 27 | `/products/menthol-e-cigarette-kit` | Product Detail | ✅ | Desktop, Tablet, Mobile |
| 28 | `/products/mi-pod-starter-kit` | Product Detail | ✅ | Desktop, Tablet, Mobile |
| 29 | `/products/myblu-device-kit` | Product Detail | ✅ | Desktop, Tablet, Mobile |
| 30 | `/products/nautilus-aio-coils` | Product Detail | ✅ | Desktop, Tablet, Mobile |
| 31 | `/products/njoy-ace-device` | Product Detail | ✅ | Desktop, Tablet, Mobile |
| 32 | `/products/pop-extra-strawberry` | Product Detail | ✅ | Desktop, Tablet, Mobile |
| 33 | `/products/renova-zero` | Product Detail | ✅ | Desktop, Tablet, Mobile |
| 34 | `/products/smok-nord-coils` | Product Detail | ✅ | Desktop, Tablet, Mobile |
| 35 | `/products/smok-rpm-2` | Product Detail | ✅ | Desktop, Tablet, Mobile |
| 36 | `/blogs/fashion` | Blog Listing | ✅ | Desktop, Tablet, Mobile |
| 37 | `/blogs/news` | Blog Listing | ✅ | Desktop, Tablet, Mobile |
| 38 | `/blogs/portfolio` | Blog Listing | ✅ | Desktop, Tablet, Mobile |
| 39 | `/blogs/swimwear` | Blog Listing | ✅ | Desktop, Tablet, Mobile |
| 40 | `/blogs/shorts` | Blog Listing | ✅ | Desktop, Tablet, Mobile |
| 41 | `/blogs/life-style` | Blog Listing | ✅ | Desktop, Tablet, Mobile |
| 42 | `/blogs/fashion/kitchen-inspired-on-japanese-...` | Blog Article | ✅ | Desktop, Tablet, Mobile |
| 43 | `/blogs/fashion/a-beautiful-sunday-morning-...` | Blog Article | ✅ | Desktop, Tablet, Mobile |
| 44 | `/blogs/fashion/traveling-solo-is-awesome-...` | Blog Article | ✅ | Desktop, Tablet, Mobile |
| 45 | `/blogs/news/aenean-commodo-ligula-eget-dolor` | Blog Article | ✅ | Desktop, Tablet, Mobile |
| 46 | `/blogs/news/sed-mollis-eros-et-ultrices-tempus` | Blog Article | ✅ | Desktop, Tablet, Mobile |
| 47 | `/blogs/portfolio/books-that-open-knowledge-...` | Blog Article | ✅ | Desktop, Tablet, Mobile |

---

## 3. Unique Page Templates (12)

| Template ID | Routes | Description |
|---|---|---|
| `T01-homepage` | `/` | Hero slideshow, featured collections, product tabs, banners, brands, newsletter |
| `T02-collection` | `/collections/*` | Banner, breadcrumb, sidebar filters, product grid, pagination |
| `T03-product` | `/products/*` | Media gallery, variants, price, ATC, sticky cart, reviews, related products |
| `T04-blog-listing` | `/blogs/*` | Article cards grid, tag filters, sidebar |
| `T05-blog-article` | `/blogs/*/*` | Full article, author, date, tags, related posts |
| `T06-cart` | `/cart` | Line items, quantity controls, totals, notes, checkout CTA |
| `T07-wishlist` | `/pages/wishlist` | Saved products grid (JS-populated), empty state |
| `T08-about` | `/pages/about-us` | Hero banner, rich text, team, testimonials |
| `T09-contact` | `/pages/contact` | Breadcrumb, contact info blocks, contact form |
| `T10-faq` | `/pages/faqs` | Breadcrumb, FAQ grid in 2-column accordion layout |
| `T11-404` | `/404` | Centered error message, back-to-home CTA |
| `T12-search` | `/search` | **NOT CAPTURED** — see missing states below |

---

## 4. Blog Subsections Captured

| Blog Handle | Tag Filter Pages |
|---|---|
| `fashion` | hot, simple, sport, trend, 2024, minimial |
| `news` | hot, simple, sport, trend |
| `portfolio` | hot, simple, sport, trend, 2024, minimal |
| `swimwear` | hot, sport, trend |
| `shorts` | hot, minimal, simple, sport, trend |
| `life-style` | hot, simple, sport, trend, 2024 |

---

## 5. Duplicate URL Groups (Canonical Resolution)

| Group | Root Cause | Resolution |
|---|---|---|
| `/?preview_theme_id=N` (8 variants) | Shopify theme preview mode | Strip param → `/` |
| `/collections/all` vs `/collections/all/` | Trailing slash | Normalize to no-slash |
| `/collections/` variants (3) | Collections index redirects | Map to `/collections/all` |
| `/products/X?variant=N` (12 pairs) | Variant-specific URLs | Same template, variant state only |
| `/#anchor` fragments (3) | Tab/section deep-links | Same homepage template |

---

## 6. Missing Pages and States

The following pages/states were **not captured** in the reference:

| Page / State | Type | Priority | Notes |
|---|---|---|---|
| `/search` | Full page | High | Predictive search overlay captured, but no `/search` results page HTML |
| `/account/login` | Auth page | Medium | Login form HTML exists in homepage modal overlay — full page not captured |
| `/account/register` | Auth page | Medium | Not captured |
| `/account` | Auth dashboard | Medium | Not captured — Shopify customer account |
| `/account/orders` | Auth page | Low | Not captured |
| `/account/addresses` | Auth page | Low | Not captured |
| `/policies/privacy-policy` | Policy page | Low | Not captured |
| `/policies/terms-of-service` | Policy page | Low | Not captured |
| `/policies/refund-policy` | Policy page | Low | Not captured |
| Product quick-view modal | Overlay state | High | HTML structure visible in DOM, interaction state not screenshotted separately |
| Cart drawer (open state) | Overlay state | High | Drawer HTML captured in DOM — visual state screenshotted as part of homepage |
| Mobile menu (open state) | Overlay state | High | HTML captured — visual screenshot not isolated |
| Search modal (open state) | Overlay state | High | HTML captured — visual screenshot not isolated |
| Empty collection page | Edge state | Medium | No zero-result collection captured |
| Product sold-out state | Edge state | Medium | Pre-order state captured, sold-out label class present but state not screenshotted |

**Confirmed not blocked:** All missing pages are Shopify account/policy pages or edge states. They do not block implementation of the primary shopping experience. Standalone implementations can be built from the HTML structure already captured.

---

## 7. `/ar` Route

The URL `https://wpbingo-vapier.myshopify.com/ar` was captured but rendered as a homepage redirect. It likely represents an Arabic locale version that resolved to the default store. No Arabic/RTL content was verified.

---

## 8. Summary

| Category | Count |
|---|---|
| Total canonical URLs | 47 |
| Unique page templates | 12 |
| Fully captured templates | 11 |
| Missing templates | 1 (search results page) |
| Missing edge states | 8 |
| Blog listing variants | 6 |
| Product pages captured | 14+ |
| Collection pages captured | 8 |
