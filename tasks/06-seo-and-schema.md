# Task 6: SEO & Schema Markup

## Objective
Add comprehensive SEO optimization to every page — meta tags, JSON-LD schema markup, Open Graph tags, sitemap, and robots.txt.

## Prerequisites
- Tasks 1–5 completed (all pages exist)

## Working Directory
`d:\BHAVINSIRWEB\final site\`

---

## Part A: SEO Helper Utilities

### `lib/seo.js`
Create a helper to generate consistent metadata:
```js
export function generatePageMeta({ title, description, path, image }) {
  const baseUrl = "https://www.kocoonjunior.com";
  return {
    title,
    description,
    alternates: { canonical: `${baseUrl}${path}` },
    openGraph: {
      title,
      description,
      url: `${baseUrl}${path}`,
      siteName: "Kocoon Junior",
      images: [{ url: image || `${baseUrl}/images/og-default.jpg`, width: 1200, height: 630 }],
      locale: "en_IN",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
```

### `lib/schema.js`
JSON-LD generators:

```js
// LocalBusiness schema (used on all pages)
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: "Kocoon Junior",
    description: "Child Development Center in Ahmedabad",
    url: "https://www.kocoonjunior.com",
    telephone: "+917600181034",
    address: { /* South Bopal address */ },
    geo: { /* lat/long */ },
    aggregateRating: { ratingValue: "5.0", reviewCount: "200" },
    openingHours: "Mo-Sa 09:00-19:00",
    // ... full schema
  };
}

// FAQPage schema
export function faqSchema(faqs) { /* ... */ }

// BreadcrumbList schema
export function breadcrumbSchema(items) { /* ... */ }

// Service schema
export function serviceSchema(service) { /* ... */ }
```

---

## Part B: Apply to All Pages

### Every page should have:
1. **`generateMetadata`** or **`export const metadata`** using `generatePageMeta()`
2. **JSON-LD `<script>`** in the page component body:
```jsx
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
```

### Page-specific schema:

| Page | Schema Types |
|---|---|
| Home | `MedicalBusiness`, `BreadcrumbList` |
| About | `MedicalBusiness`, `BreadcrumbList` |
| Services Hub | `MedicalBusiness`, `BreadcrumbList` |
| Each Service Page | `MedicalBusiness`, `Service`, `FAQPage`, `BreadcrumbList` |
| FAQ | `FAQPage`, `BreadcrumbList` |
| Branch Pages | `LocalBusiness` (with specific branch address), `BreadcrumbList` |
| Students | `BreadcrumbList` |
| Feedback | `BreadcrumbList` |
| Blog | `BreadcrumbList` |

### Meta title/description checklist:

| Page | Title Pattern | Description (150–160 chars) |
|---|---|---|
| Home | "Expert Child Development Services in Ahmedabad \| Kocoon Junior" | Include: services, location, trust signals |
| About | "About Kocoon Junior - Best Child Development Center Ahmedabad" | Mission, experience, team |
| Services Hub | "Child Development Services in Ahmedabad \| Kocoon Junior" | All services listed |
| Speech Therapy | "Best Speech Therapy Center in Ahmedabad \| Kocoon Junior" | Service-specific |
| ... | Pattern: "Best [Service] Center in Ahmedabad \| Kocoon Junior" | |
| FAQ | "FAQs - Child Development Questions Answered \| Kocoon Junior" | |
| South Bopal | "Kocoon Junior South Bopal - Child Development Center" | |
| Shela | "Kocoon Junior Shela - Child Development Center" | |
| Sanand | "Kocoon Junior Sanand - Child Development Center" | |

---

## Part C: Sitemap & Robots

### `public/sitemap.xml`
Include every page URL with `lastmod` (today's date), `changefreq`, and `priority`:
- Home: priority 1.0
- Services, About: priority 0.8
- Service detail pages: priority 0.7
- Branch pages: priority 0.7
- FAQ, Blog, Students, Feedback: priority 0.6

### `public/robots.txt`
```
User-agent: *
Allow: /
Sitemap: https://www.kocoonjunior.com/sitemap.xml
```

---

## Part D: Image Alt Tags
Audit all `<img>` and `<Image>` tags across the codebase. Every image must have a descriptive `alt` tag with relevant keywords. Examples:
- Hero: `"Children playing at Kocoon Junior child development center Ahmedabad"`
- Service icon: `"Speech therapy for children in Ahmedabad"`

---

## Acceptance Criteria
- [ ] Every page has unique `<title>` and `<meta description>`
- [ ] Every page has Open Graph tags
- [ ] Every page has canonical URL
- [ ] JSON-LD schema renders correctly (validate with browser DevTools)
- [ ] `sitemap.xml` lists all pages
- [ ] `robots.txt` is correct
- [ ] All images have descriptive `alt` tags
- [ ] `npm run build` succeeds
