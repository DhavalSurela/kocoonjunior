# Task 4: About Page & Service Pages

## Objective
Build the About Us page, the Services hub page, and all 12 individual service detail pages.

## Prerequisites
- Task 1 (project setup) completed
- Task 2 (design system + components + `data/services.js`) completed

## Working Directory
`d:\BHAVINSIRWEB\final site\`

---

## Page 1: About Us

### File: `app/about-best-child-development-center-ahmedabad/page.js`

### Sections
1. **Hero banner** — "About Kocoon Junior" with gradient background
2. **Our Story** — How Kocoon Junior started, years of experience, mission
3. **Mission & Vision** — Two-column cards
   - Mission: "Empower every child to reach their full developmental potential"
   - Vision: "Be Ahmedabad's most trusted child development center"
4. **Our Approach** — Step-by-step: Assessment → Plan → Therapy → Progress
5. **Team Expertise** — Grid of expertise areas (credentials, years, specializations). No individual bios needed — focus on collective experience
6. **Stats Counter** — Uses `<Counter>` component
   - 10+ Years Experience
   - 2000+ Children Helped
   - 3 Centers
   - 50+ Professionals
7. **CTA Banner** — "Start Your Child's Journey Today"

### SEO
```js
export const metadata = {
  title: "About Kocoon Junior - Best Child Development Center in Ahmedabad",
  description: "Learn about Kocoon Junior's mission, experienced team & evidence-based approach to child development in Ahmedabad. 10+ years of transforming children's lives.",
};
```

---

## Page 2: Services Hub

### File: `app/services-best-child-development-center-ahmedabad/page.js`

### Sections
1. **Hero banner** — "Our Services" with subtitle
2. **Services grid** — Uses `<ServicesGrid>` component with ALL 12 services from `data/services.js`
3. **How We Work** — 4-step process (Assessment → Plan → Therapy → Review)
4. **CTA Banner** — "Not sure which service? Book a free consultation"

### SEO
```js
export const metadata = {
  title: "Child Development Services in Ahmedabad | Kocoon Junior",
  description: "Explore our complete range of child development services: Speech Therapy, ABA Therapy, Autism support, Special Education & more in Ahmedabad.",
};
```

---

## Pages 3–14: Individual Service Pages (Template-Driven)

### Files: `app/services/[slug]/page.js` pattern
Each service has its own folder matching the existing URL:

| # | Service | Folder Name |
|---|---------|-------------|
| 1 | Speech Therapy | `best-speech-therapy-center-ahmedabad` |
| 2 | ABA Therapy | `best-aba-therapy-center-ahmedabad` |
| 3 | Autism | `best-autism-center-ahmedabad` |
| 4 | Hyperactive Child | `best-hyperactive-child-center-ahmedabad` |
| 5 | Delayed Development | `best-delayed-development-center-ahmedabad` |
| 6 | Seating Problem | `best-seating-problem-center-ahmedabad` |
| 7 | Daily Learning Activity | `best-daily-learning-activity-center-ahmedabad` |
| 8 | Attention Disorder | `best-attention-disorder-center-ahmedabad` |
| 9 | Inferiority Complex | `best-inferiority-complex-center-ahmedabad` |
| 10 | Special Education | `best-special-education-center-ahmedabad` |
| 11 | Fine Motor Skills | `best-fine-motor-skills-center-ahmedabad` |
| 12 | Eye Coordination | `best-eye-coordination-center-ahmedabad` |

### Recommended Approach
Create a shared `components/ServicePageTemplate.jsx` that all 12 pages use:

```jsx
// components/ServicePageTemplate.jsx
export default function ServicePageTemplate({ service }) {
  // Renders all sections below using the service data object
}
```

Each page imports data from `data/services.js` and passes it to the template:
```jsx
// app/services/best-speech-therapy-center-ahmedabad/page.js
import { services } from "@/data/services";
import ServicePageTemplate from "@/components/ServicePageTemplate";

const service = services.find(s => s.slug === "best-speech-therapy-center-ahmedabad");

export const metadata = { title: service.metaTitle, description: service.metaDescription };

export default function SpeechTherapyPage() {
  return <ServicePageTemplate service={service} />;
}
```

### Service Page Template Sections
1. **Hero** — Service name, icon/image, breadcrumb
2. **Overview** — 2–3 paragraphs explaining the service
3. **Benefits** — Icon list (4–6 benefits per service)
4. **How It Works** — Step-by-step process (3–4 steps)
5. **FAQ Accordion** — Uses `<Accordion>` with 3–5 FAQs per service
6. **Related Services** — 3 related service cards
7. **CTA** — "Book a Free Consultation for [Service Name]"

### Content Guidelines
For each service in `data/services.js`, write:
- **Description**: 200–300 words, parent-friendly, educational
- **Benefits**: 4–6 bullet points
- **Steps**: 3–4 therapy process steps
- **FAQs**: 3–5 common parent questions with detailed answers

Use the existing site's content as a base and improve upon it.

---

## Acceptance Criteria
- [ ] About page renders all sections with proper layout
- [ ] Services hub shows all 12 services in a responsive grid
- [ ] All 12 service detail pages render using the shared template
- [ ] Each service page has unique content, benefits, FAQs
- [ ] Service pages link to related services
- [ ] All pages are responsive
- [ ] `npm run build` succeeds with all pages exporting
