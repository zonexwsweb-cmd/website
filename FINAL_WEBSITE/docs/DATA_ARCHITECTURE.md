# DATA ARCHITECTURE
**Phase 01 — Catalog, Navigation, and Content Data Structures**

---

## 1. Overview

The reference site is a Shopify store. Data is served via Liquid templates and Shopify APIs. For standalone HTML implementation, all data must be encoded as static JSON files in `FINAL_WEBSITE/data/`. No prices, reviews, ratings, or availability are invented — the schemas below define structure only. Actual values must come from licensed or placeholder content.

---

## 2. Navigation Data Schema

Extracted from main navigation HTML (`homepage-desktop.html`).

```json
{
  "navigation": {
    "top_links": [],
    "primary": [
      {
        "label": "Home",
        "url": "/",
        "mega_menu": {
          "type": "image_grid",
          "columns": [
            { "image": "", "label": "Home 1", "url": "/" },
            { "image": "", "label": "Home 2", "url": "/" },
            { "image": "", "label": "Home 3", "url": "/" },
            { "image": "", "label": "Home 4", "url": "/" },
            { "image": "", "label": "Home 5", "url": "/" },
            { "image": "", "label": "Home 6", "url": "/" }
          ]
        }
      },
      {
        "label": "Shop",
        "url": "/collections/all",
        "mega_menu": {
          "type": "columns_with_products",
          "columns": [
            {
              "heading": "Vape Kits",
              "links": [
                { "label": "All Products", "url": "/collections/all" },
                { "label": "Best Vapes", "url": "/collections/best-vapes" },
                { "label": "Vape Mods", "url": "/collections/vape-mods" },
                { "label": "Vape Pods", "url": "/collections/vape-pods" }
              ]
            },
            {
              "heading": "Accessories",
              "links": [
                { "label": "Vape Coils", "url": "/collections/vape-coils" },
                { "label": "Vaping Tanks", "url": "/collections/vaping-tanks" },
                { "label": "Clearance", "url": "/collections/clearance" }
              ]
            }
          ],
          "featured_products": []
        }
      },
      {
        "label": "Product",
        "url": "/collections/all",
        "mega_menu": {
          "type": "product_showcase",
          "featured_products": []
        }
      },
      {
        "label": "Blog",
        "url": "/blogs/fashion",
        "mega_menu": {
          "type": "blog_posts",
          "featured_articles": []
        }
      },
      {
        "label": "Featured",
        "url": "/",
        "mega_menu": {
          "type": "columns_links",
          "columns": []
        }
      }
    ],
    "footer": {
      "columns": [
        {
          "heading": "ONLINE HELP",
          "links": [
            { "label": "Help Portal", "url": "#" },
            { "label": "Contact Us", "url": "/pages/contact" },
            { "label": "Delivery Information", "url": "#" },
            { "label": "Click and Collect", "url": "#" }
          ]
        },
        {
          "heading": "COMPANY",
          "links": [
            { "label": "About Us", "url": "/pages/about-us" },
            { "label": "Careers", "url": "#" },
            { "label": "Affiliates", "url": "#" }
          ]
        },
        {
          "heading": "POLICIES",
          "links": [
            { "label": "Privacy Policy", "url": "#" },
            { "label": "Refund Policy", "url": "#" },
            { "label": "Terms of Service", "url": "#" }
          ]
        },
        {
          "heading": "NEWSLETTER",
          "type": "newsletter"
        }
      ],
      "social_links": [
        { "platform": "facebook", "url": "#" },
        { "platform": "instagram", "url": "#" },
        { "platform": "twitter", "url": "#" }
      ],
      "payment_icons": ["visa", "mastercard", "paypal", "amex"]
    }
  }
}
```

---

## 3. Product Schema

Extracted from product detail page HTML (`products-smok-novo-cartridge-7ce872b085-desktop.html`).

```json
{
  "product": {
    "id": "",
    "handle": "smok-novo-cartridge",
    "title": "SMOK Novo Cartridge",
    "vendor": "Joyetech",
    "vendor_url": "/collections/vendors?q=Joyetech",
    "type": "",
    "collections": ["vape-pods", "best-vapes"],
    "tags": [],
    "description": "",
    "images": [
      {
        "src": "",
        "alt": "",
        "width": 0,
        "height": 0,
        "position": 1
      }
    ],
    "variants": [
      {
        "id": "",
        "title": "30ml",
        "option1": "30ml",
        "option2": null,
        "option3": null,
        "price": 0,
        "compare_at_price": 0,
        "available": true,
        "sku": "",
        "inventory_quantity": 0
      }
    ],
    "options": [
      {
        "name": "Size",
        "position": 1,
        "values": ["30ml", "40ml", "50ml"]
      }
    ],
    "price": 0,
    "compare_at_price": 0,
    "price_varies": false,
    "available": true,
    "reviews": {
      "rating": 0,
      "count": 0,
      "source": "judge.me"
    },
    "metafields": {}
  }
}
```

**Note:** Actual prices (`$50.00` regular, `$60.00` compare-at) were observed in the product HTML. These are from the reference store and should not be used in a new implementation without authorization.

---

## 4. Collection Schema

Extracted from collection page HTML.

```json
{
  "collection": {
    "id": "",
    "handle": "all",
    "title": "Products",
    "description": "",
    "image": {
      "src": "",
      "alt": ""
    },
    "breadcrumb_image": "/assets/images/bg-breadcrumb.webp",
    "products_count": 0,
    "filters": [
      {
        "type": "price",
        "label": "Price",
        "min": 0,
        "max": 999
      },
      {
        "type": "swatch",
        "label": "Color",
        "values": []
      },
      {
        "type": "swatch",
        "label": "Size",
        "values": []
      }
    ],
    "sort_options": [
      { "value": "manual", "label": "Featured" },
      { "value": "best-selling", "label": "Best Selling" },
      { "value": "title-ascending", "label": "Alphabetically, A-Z" },
      { "value": "title-descending", "label": "Alphabetically, Z-A" },
      { "value": "price-ascending", "label": "Price, Low to High" },
      { "value": "price-descending", "label": "Price, High to Low" },
      { "value": "created-descending", "label": "Date, New to Old" },
      { "value": "created-ascending", "label": "Date, Old to New" }
    ],
    "pagination": {
      "current_page": 1,
      "total_pages": 1,
      "per_page": 12
    },
    "products": []
  }
}
```

---

## 5. Blog and Article Schema

Extracted from blog listing and article page HTML.

```json
{
  "blog": {
    "handle": "fashion",
    "title": "Fashion",
    "articles_count": 0,
    "tags": ["hot", "simple", "sport", "trend", "2024", "minimal"],
    "articles": [
      {
        "id": "",
        "handle": "kitchen-inspired-on-japanese",
        "title": "",
        "author": "",
        "published_at": "",
        "excerpt": "",
        "content": "",
        "image": {
          "src": "",
          "alt": ""
        },
        "tags": [],
        "url": "/blogs/fashion/kitchen-inspired-on-japanese"
      }
    ]
  }
}
```

---

## 6. Homepage Sections Schema

Each homepage section is independently configurable. The structure maps to the Shopify section system.

```json
{
  "homepage": {
    "sections": [
      {
        "id": "slideshow",
        "type": "slideshow",
        "slides": [
          {
            "id": "slide-1",
            "image": "",
            "subheading": "",
            "heading": "",
            "description": "",
            "button_label": "",
            "button_url": "",
            "button_style": "outlined"
          }
        ],
        "settings": {
          "autoplay": false,
          "autoplay_speed": 10000
        }
      },
      {
        "id": "two-banner",
        "type": "two-banner",
        "banners": [
          { "image": "", "label": "", "url": "" },
          { "image": "", "label": "", "url": "" }
        ]
      },
      {
        "id": "section-title",
        "type": "section-title",
        "heading": "",
        "button_label": "",
        "button_url": ""
      },
      {
        "id": "collections-image",
        "type": "collections-image",
        "collections": []
      },
      {
        "id": "single-banner",
        "type": "single-banner",
        "image": "",
        "heading": "",
        "subheading": "",
        "button_label": "",
        "button_url": ""
      },
      {
        "id": "background-image",
        "type": "background-image",
        "video": "",
        "image": "",
        "heading": ""
      },
      {
        "id": "product-tabs",
        "type": "product-tabs",
        "tabs": [
          {
            "label": "LATEST PRODUCTS",
            "collection": "all"
          },
          {
            "label": "TOP RATING",
            "collection": "best-vapes"
          },
          {
            "label": "FEATURED",
            "collection": "frontpage"
          }
        ],
        "columns": 5,
        "autoplay": false
      },
      {
        "id": "three-banner",
        "type": "three-banner",
        "banners": []
      },
      {
        "id": "featured-products",
        "type": "featured-products",
        "collection": "",
        "products": []
      },
      {
        "id": "brands",
        "type": "brands",
        "brands": [
          { "name": "Aspire", "image": "", "url": "/collections/vendors?q=Aspire" },
          { "name": "Eleaf", "image": "", "url": "/collections/vendors?q=Eleaf" },
          { "name": "Joyetech", "image": "", "url": "/collections/vendors?q=Joyetech" },
          { "name": "Smok", "image": "", "url": "/collections/vendors?q=Smok" },
          { "name": "Vaporesso", "image": "", "url": "/collections/vendors?q=Vaporesso" }
        ]
      },
      {
        "id": "newsletter",
        "type": "newsletter",
        "heading": "SIGN UP & SAVE 10%",
        "description": "Sign up to our newsletter today and receive 10% OFF your first order.",
        "background_color": "#bd0028"
      }
    ]
  }
}
```

---

## 7. Cart Schema

```json
{
  "cart": {
    "token": "",
    "note": "",
    "item_count": 0,
    "total_price": 0,
    "items": [
      {
        "id": 0,
        "variant_id": 0,
        "product_id": 0,
        "product_title": "",
        "variant_title": "",
        "quantity": 1,
        "price": 0,
        "total_price": 0,
        "url": "",
        "image": "",
        "options_with_values": []
      }
    ],
    "requires_shipping": true,
    "currency": "USD"
  }
}
```

---

## 8. FAQ Schema

Extracted from FAQ page HTML.

```json
{
  "faq": {
    "sections": [
      {
        "heading": "01. The order",
        "items": [
          {
            "question": "When do I receive my order?",
            "answer": ""
          },
          {
            "question": "I now see the longer delivery time of (a part of) my order. How can I cancel it?",
            "answer": ""
          }
        ]
      },
      {
        "heading": "02. Payment",
        "items": []
      },
      {
        "heading": "03. Delivery",
        "items": []
      },
      {
        "heading": "04. Returns",
        "items": []
      }
    ]
  }
}
```

---

## 9. Data Separation Principles

| Concern | Approach |
|---|---|
| Navigation labels/URLs | JSON file in `data/navigation.json` |
| Product catalog | JSON file in `data/products/` (one file per product) |
| Collections | JSON file in `data/collections/` (one file per collection) |
| Blog articles | JSON file in `data/blog/` (one file per article) |
| Homepage sections | JSON file in `data/homepage.json` |
| FAQ content | JSON file in `data/faq.json` |
| Site settings | JSON file in `data/settings.json` |

No data is hardcoded in HTML templates. All templates reference data via JavaScript fetch or are pre-rendered with data injected at build time.

---

## 10. Catalog Data Observed (from rendered HTML)

The following product slugs were captured and can be used as the product catalog seed:

| Handle | Category | Vendor |
|---|---|---|
| smok-novo-cartridge | Vape Pods | Joyetech |
| 100ml-nic-salt-juice | E-Liquid | — |
| 60ml-vape-juice | E-Liquid | — |
| aio-vape-kit | Vape Kits | — |
| dry-tobacco-30ml | E-Liquid | — |
| menthol-e-cigarette-kit | Vape Kits | — |
| mi-pod-starter-kit | Vape Pods | — |
| myblu-device-kit | Vape Pods | — |
| nautilus-aio-coils | Vape Coils | Aspire |
| njoy-ace-device | Vape Pods | — |
| pop-extra-strawberry | E-Liquid | — |
| renova-zero | Vape Pods | Vaporesso |
| smok-nord-coils | Vape Coils | Smok |
| smok-rpm-2 | Vape Mods | Smok |
| geekvape-obelisk-pod-cartridge | Vape Pods | GeekVape |

**Important:** Product titles, SKUs, and slugs are from the reference store. All prices and commercial claims must be treated as reference examples only. The implementation must use freshly authored product data.

---

## 11. Shopify-to-Standalone Data Flow

| Shopify Source | Standalone Equivalent |
|---|---|
| `{{ product }}` Liquid object | `data/products/{handle}.json` |
| `{{ collection.products }}` | `data/collections/{handle}.json` |
| `{{ article }}` | `data/blog/{handle}.json` |
| `{{ cart }}` | `localStorage` / client-side cart state |
| `{{ shop }}` | `data/settings.json` |
| `{{ navigation }}` | `data/navigation.json` |
| Shopify Search API | `data/products/*.json` client-side filter |
| Shopify Cart API (`/cart.js`) | Custom `cart.js` module with localStorage |
| Shopify Wishlist (custom) | `localStorage` wishlist state |
