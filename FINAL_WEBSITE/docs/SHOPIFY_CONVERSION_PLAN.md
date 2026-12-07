# SHOPIFY CONVERSION PLAN
**Phase 01 — Liquid Template Architecture and Migration Strategy**

---

## 1. Conversion Philosophy

The standalone HTML implementation is built to be Shopify Liquid-ready from the first line. Every structural decision — file naming, section boundaries, data flow, component scope — mirrors the Shopify theme architecture. Converting from standalone HTML to Liquid requires substituting static data references with Liquid objects, not restructuring HTML.

---

## 2. Shopify Theme File Structure

Target Liquid theme structure after conversion:

```
shopify-theme/
├── layout/
│   └── theme.liquid             (global HTML wrapper, head, header, footer)
├── templates/
│   ├── index.json               (homepage section assignments)
│   ├── product.json
│   ├── collection.json
│   ├── blog.json
│   ├── article.json
│   ├── cart.json
│   ├── page.json                (generic page template)
│   ├── page.about.json
│   ├── page.contact.json
│   ├── page.faq.json
│   ├── page.wishlist.json
│   ├── search.json
│   └── 404.json
├── sections/
│   ├── header.liquid
│   ├── footer.liquid
│   ├── announcement-bar.liquid
│   ├── slideshow.liquid
│   ├── two-banner.liquid
│   ├── three-banner.liquid
│   ├── single-banner.liquid
│   ├── background-image.liquid
│   ├── collection-image.liquid
│   ├── product-tabs.liquid
│   ├── featured-products.liquid
│   ├── featured-title.liquid
│   ├── brands.liquid
│   ├── newsletter.liquid
│   ├── product-template.liquid
│   ├── collection-template.liquid
│   ├── blog-template.liquid
│   ├── article-template.liquid
│   ├── cart-template.liquid
│   ├── wishlist-template.liquid
│   ├── about-template.liquid
│   ├── contact-template.liquid
│   ├── faq-template.liquid
│   ├── search-template.liquid
│   └── 404-template.liquid
├── snippets/
│   ├── product-card.liquid
│   ├── article-card.liquid
│   ├── breadcrumb.liquid
│   ├── pagination.liquid
│   ├── product-media.liquid
│   ├── product-form.liquid
│   ├── filter-sidebar.liquid
│   ├── price.liquid
│   ├── swatch.liquid
│   ├── icon.liquid
│   └── meta-tags.liquid
├── assets/
│   ├── css/ (from FINAL_WEBSITE/assets/css/)
│   ├── js/  (from FINAL_WEBSITE/assets/js/)
│   ├── fonts/
│   └── images/
└── config/
    ├── settings_schema.json     (theme customizer settings)
    └── settings_data.json       (default values)
```

---

## 3. HTML-to-Liquid Substitution Map

### Global Variables

| Standalone (HTML/JS) | Liquid Equivalent |
|---|---|
| `data/settings.json` → JS fetch | `{{ shop.name }}`, `{{ shop.currency }}`, `{{ shop.email }}` |
| `data/navigation.json` | `{{ section.settings.menu }}` → `linklists[handle]` |
| Currency "USD" | `{{ cart.currency.iso_code }}` |
| Logo src | `{{ section.settings.logo \| image_url: width: 400 }}` |

### Product Variables

| Standalone HTML | Liquid |
|---|---|
| `product.title` | `{{ product.title }}` |
| `product.price` | `{{ product.price \| money }}` |
| `product.compare_at_price` | `{{ product.compare_at_price \| money }}` |
| `product.vendor` | `{{ product.vendor }}` |
| `product.handle` | `{{ product.handle }}` |
| `product.images[0]` | `{{ product.featured_image \| image_url: width: 600 }}` |
| Variant loop | `{% for variant in product.variants %}` |
| Option loop | `{% for option in product.options_with_values %}` |
| `product.available` | `{% if product.available %}` |
| ATC form | `{% form 'product', product, id: product_form_id %}` |

### Collection Variables

| Standalone HTML | Liquid |
|---|---|
| `collection.title` | `{{ collection.title }}` |
| `collection.products` loop | `{% for product in collection.products %}` |
| `collection.products_count` | `{{ collection.products_count }}` |
| `collection.filters` | `{% for filter in collection.filters %}` |
| Sort by | `{{ collection.sort_by }}` |
| Pagination | `{% paginate collection.products by 12 %}` |

### Article / Blog Variables

| Standalone HTML | Liquid |
|---|---|
| `article.title` | `{{ article.title }}` |
| `article.content` | `{{ article.content }}` |
| `article.image` | `{{ article.image \| image_url: width: 800 }}` |
| `article.author` | `{{ article.author }}` |
| `article.published_at` | `{{ article.published_at \| date: '%B %d, %Y' }}` |
| Blog article loop | `{% for article in blog.articles %}` |
| Blog tag filter | `{{ blog.tags }}` |

---

## 4. Section Schema Mapping

Each standalone HTML component maps to a Shopify section with a schema block.

### Example: Slideshow Section Schema

```json
{
  "name": "Slideshow",
  "tag": "section",
  "class": "wpbingo-section wpbingo-section--slideshow",
  "settings": [
    { "type": "checkbox", "id": "autoplay", "label": "Autoplay", "default": false },
    { "type": "range", "id": "autoplay_speed", "label": "Autoplay speed (ms)", "min": 3000, "max": 15000, "step": 1000, "default": 5000 }
  ],
  "blocks": [
    {
      "name": "Slide",
      "type": "slide",
      "settings": [
        { "type": "image_picker", "id": "image", "label": "Image" },
        { "type": "text", "id": "subheading", "label": "Subheading" },
        { "type": "text", "id": "heading", "label": "Heading" },
        { "type": "textarea", "id": "description", "label": "Description" },
        { "type": "text", "id": "button_label", "label": "Button label" },
        { "type": "url", "id": "button_url", "label": "Button URL" }
      ]
    }
  ],
  "presets": [
    { "name": "Slideshow", "blocks": [{ "type": "slide" }, { "type": "slide" }] }
  ]
}
```

This schema pattern applies to every section. The standalone HTML section attributes directly map to `section.settings.*` and `section.blocks` iteration.

---

## 5. Product Card Snippet Conversion

**Standalone HTML structure:**
```html
<div class="product-card" data-handle="{handle}" data-id="{id}">
  <a href="/products/{handle}">
    <img src="{image}" alt="{title}" width="330" height="390">
  </a>
  <h3 class="product-card__name"><a href="/products/{handle}">{title}</a></h3>
  <span class="product-card__price">{price}</span>
</div>
```

**Liquid snippet (`snippets/product-card.liquid`):**
```liquid
<div class="product-card" data-handle="{{ product.handle }}" data-id="{{ product.id }}">
  <a href="{{ product.url }}">
    <img src="{{ product.featured_image | image_url: width: 330, height: 390, crop: 'center' }}"
         alt="{{ product.featured_image.alt | escape }}"
         width="330" height="390"
         loading="lazy">
  </a>
  <h3 class="product-card__name">
    <a href="{{ product.url }}">{{ product.title }}</a>
  </h3>
  <span class="product-card__price">{{ product.price | money }}</span>
  {% if product.compare_at_price > product.price %}
    <span class="product-card__price--compare">{{ product.compare_at_price | money }}</span>
  {% endif %}
</div>
```

---

## 6. Filter System Conversion

**Standalone:** Client-side JSON filtering via custom JS.

**Shopify Liquid:** Uses `collection.filters` object (Shopify Online Store 2.0 filtering):

```liquid
{% for filter in collection.filters %}
  {% if filter.type == 'price_range' %}
    {# Price range filter #}
  {% elsif filter.type == 'list' %}
    {% for filter_value in filter.values %}
      <label>
        <input type="checkbox" name="{{ filter_value.param_name }}"
               value="{{ filter_value.value }}"
               {% if filter_value.active %}checked{% endif %}>
        {{ filter_value.label }} ({{ filter_value.count }})
      </label>
    {% endfor %}
  {% endif %}
{% endfor %}
```

The standalone filter system must be built to match Shopify's URL parameter pattern (`?filter.p.m.color=red`) so that the transition requires only swapping the fetch endpoint.

---

## 7. Cart System Conversion

| Standalone | Shopify |
|---|---|
| `localStorage` cart JSON | Shopify Cart API (`/cart.js`, `/cart/add.js`, `/cart/change.js`) |
| Custom JS cart module | Same JS, switch fetch URLs from local to Shopify endpoints |
| Cart drawer HTML | Identical HTML, data populated by Shopify cart JSON |
| Quantity controls | Same HTML, JS calls `/cart/change.js` |

**Key principle:** Build the cart UI and logic to match the Shopify Cart API response shape exactly. Conversion requires only changing the fetch endpoint from a local mock to `/cart.js`.

---

## 8. Wishlist Conversion

The reference site uses a custom wishlist (not Shopify native). The standalone implementation uses `localStorage`.

**On conversion:**
- If using WPBingo approach: implement as a custom Shopify metafield per customer
- If using a Shopify app: integrate with the app API
- Minimum viable: retain `localStorage` wishlist (works without accounts)

---

## 9. Search Conversion

| Standalone | Shopify |
|---|---|
| Client-side JSON filter | Shopify Predictive Search API: `GET /search/suggest.json?q={query}&resources[type]=product,article` |
| Search results page | `GET /search?q={query}&type=product` → Liquid `search` object |

The predictive search JS (`predictive-search.js`) already makes this call in the reference. The standalone implementation should mock the API response shape, making the swap trivial.

---

## 10. Settings Schema Planning

Theme customizer settings needed for the Shopify conversion (from observed configuration):

| Setting | Type | Used By |
|---|---|---|
| Logo | image_picker | Header |
| Logo max-width | range (px) | Header |
| Primary color | color | Global (--theme-color) |
| Secondary color | color | Global (--secondary-color) |
| Body font | font_picker | Global |
| Heading font | font_picker | Global |
| Container max-width | range | Layout |
| Header sticky | checkbox | Header |
| Header transparent homepage | checkbox | Header |
| Topbar enabled | checkbox | Announcement bar |
| Topbar text | richtext | Announcement bar |
| Footer columns (1–4 each) | link_list + text | Footer |
| Newsletter heading | text | Newsletter section |
| Newsletter subtext | text | Newsletter section |
| Newsletter bg color | color | Newsletter section |

---

## 11. Conversion Effort Estimate

| Component | Conversion Effort | Notes |
|---|---|---|
| HTML structure | Low | Direct `{{ }}` substitution |
| CSS | None | CSS is identical |
| Navigation | Low | Replace static JSON with `linklist` |
| Product card | Low | Snippet already parameterized |
| Collection template | Medium | Filter system + pagination |
| Product template | Medium | Variants, form, media gallery |
| Blog templates | Low | Liquid blog/article objects are straightforward |
| Cart | Medium | Switch localStorage to Shopify Cart API |
| Search | Low | Switch mock to Predictive Search API |
| Wishlist | Low-Medium | Decide on storage strategy |
| Settings schema | Medium | Schema JSON must match all customizable values |
| Section schemas | High | Every section needs a schema block |
| OS 2.0 JSON templates | Low | JSON files assign sections to templates |

**Total estimated Liquid conversion time (from complete standalone HTML):** 3–5 weeks for a single developer.

---

## 12. OS 2.0 Requirements Checklist

The reference site is confirmed as Shopify OS 2.0 (Online Store 2.0) based on:
- Section IDs in `shopify-section-template--{id}__*` format
- JSON template assignments
- `data-section-type` attributes
- `{% form 'product', product %}` syntax in forms

**OS 2.0 requirements for the Liquid conversion:**
- [ ] All templates use `.json` format (not `.liquid` templates)
- [ ] All sections have a `{% schema %}` block
- [ ] All sections are properly `{% render %}`-ed (not `{% include %}`)
- [ ] App blocks supported via `{% content_for_header %}` and block architecture
- [ ] Dynamic sections can be added/removed via theme editor
- [ ] `settings_schema.json` defines all global customizer options
