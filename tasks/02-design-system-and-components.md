# Task 2: Design System & Reusable Components

## Objective
Build the Tailwind design system and all reusable components (layout + UI + sections). After this task, every page can be assembled from these building blocks.

## Prerequisites
- Task 1 completed (Next.js + Tailwind initialized, all route folders exist)

## Working Directory
`d:\BHAVINSIRWEB\final site\`

## Design Reference
- Primary inspiration: [butterflylearnings.com](https://www.butterflylearnings.com)
- Style: Modern, friendly, professional medical feel, soft colors, kid-friendly visuals

---

## Part A: Tailwind Configuration

### `tailwind.config.js` — Custom Tokens

| Token | Key | Value | Usage |
|---|---|---|---|
| Primary blue | `primary` | `#4A90D9` + shades (50–900) | Headers, CTAs, links |
| Warm amber | `secondary` | `#F5A623` + shades | Accents, highlights |
| Growth green | `accent` | `#7ED321` + shades | Success, growth icons |
| Surface | `surface` | `#FAFBFE` | Page backgrounds |
| Dark | `dark` | `#2C3E50` | Body text |
| Heading font | `heading` | `var(--font-heading)` | h1–h6 |
| Body font | `body` | `var(--font-body)` | p, spans |

Custom extensions needed:
- `animation`: `fade-up`, `fade-in`, `slide-right`, `pulse-soft`, `float`
- `keyframes` for each animation
- `backgroundImage` with brand gradients
- `boxShadow` with `glass` shadow variant
- Custom `container` centered with max-width 1280px

### `app/globals.css` — Base Styles
- Tailwind directives (`@tailwind base/components/utilities`)
- `@layer base` — smooth scroll, font variables, selection highlight color
- `@layer components` — `.glass-card`, `.gradient-btn`, `.section-padding`
- `@layer utilities` — `.text-gradient`, `.animate-on-scroll`

---

## Part B: Layout Components

### `components/layout/Header.jsx` — `"use client"`
- **Desktop**: Logo left, nav center, CTA + language toggle right
- **Mobile**: Logo left, hamburger right → slide-in drawer
- **Scroll behavior**: Transparent on top → white + shadow after 50px scroll
- Navigation items:
  - Home → `/`
  - About Us → `/about-best-child-development-center-ahmedabad`
  - Services (mega dropdown with all 12 services) → `/services-best-child-development-center-ahmedabad`
  - Our Students → `/students-best-child-development-center-ahmedabad`
  - Feedback → `/feedback-best-child-development-center-ahmedabad`
  - Blog → `/our-blog-best-child-development-center-ahmedabad`
  - FAQs → `/our-faqs-on-best-child-development-center-ahmedabad`
  - Branches (dropdown: South Bopal, Shela, Sanand)
  - **Book a Free Consultation** (CTA button → `tel:+917600181034`)
- Language toggle: `EN | हि` button

### `components/layout/Footer.jsx`
- 4-column grid: About | Quick Links | Services | Contact Us
- Bottom bar: Copyright, social icons, language toggle
- Responsive: stacks to 2-col on tablet, 1-col on mobile

---

## Part C: UI Components

### `components/ui/Button.jsx`
- Variants: `primary` (gradient), `secondary` (outline), `white`
- Sizes: `sm`, `md`, `lg`
- Props: `href` (renders as `<Link>`), `onClick`, `children`, `className`

### `components/ui/Card.jsx`
- Glassmorphism card with hover lift animation
- Props: `children`, `className`, `hoverable` (boolean)

### `components/ui/SectionHeading.jsx`
- Centered heading with subtitle and decorative underline accent
- Props: `title`, `subtitle`, `align` (`center` | `left`)

### `components/ui/Accordion.jsx` — `"use client"`
- Expandable FAQ items with smooth height animation
- Props: `items` (array of `{ question, answer }`)
- Only one item open at a time

### `components/ui/Counter.jsx` — `"use client"`
- Animated number counter (counts up when scrolled into view)
- Uses `IntersectionObserver`
- Props: `end` (number), `suffix` (e.g., "+"), `label`

### `components/ui/TestimonialSlider.jsx` — `"use client"`
- Auto-advancing slider with dots, touch swipe support
- Props: `testimonials` (array of `{ name, text, rating }`)

---

## Part D: Section Components

### `components/sections/Hero.jsx`
- Full-width gradient background
- Large heading, subtext, CTA button
- Stats bar (2000+ Parents | 3 Centers | 5.0★ Rating)
- Background decorative shapes/circles for depth
- Props: `title`, `subtitle`, `ctaText`, `ctaHref`, `stats` (array), `backgroundImage`

### `components/sections/ServicesGrid.jsx`
- Grid of service cards (3 cols desktop, 2 tablet, 1 mobile)
- Each card: icon, title, short description, "Learn More" link
- Props: `services` (array), `limit` (optional, for showing subset on home)

### `components/sections/WhyChooseUs.jsx`
- Icon + text grid showing trust signals
- Items: Experienced Team, Evidence-Based Therapy, Personalized Care, Parent Support, 3 Locations
- Alternating icon colors using primary/secondary/accent

### `components/sections/BranchCard.jsx`
- Card showing branch name, address, phone, mini Google Map
- Props: `name`, `address`, `phone`, `mapEmbedUrl`

### `components/sections/CTABanner.jsx`
- Full-width gradient banner
- Heading + CTA button
- Props: `title`, `subtitle`, `ctaText`, `ctaHref`

### `components/ChatbotWidget.jsx` — `"use client"`
- Fixed bottom-right floating WhatsApp button
- Pulse animation to draw attention
- Opens: `https://wa.me/917600181034?text=Hi, I would like to book a consultation for my child.`

### `components/GoogleMap.jsx`
- Google Maps `<iframe>` embed wrapper
- Props: `src` (embed URL), `title`

---

## Part E: Data Files

### `data/services.js`
Export array of all 12 services:
```js
export const services = [
  {
    slug: "best-speech-therapy-center-ahmedabad",
    name: "Speech Therapy",
    shortDescription: "...",
    icon: "🗣️", // or SVG path
    description: "Full page description...",
    benefits: ["Clear pronunciation", "Vocabulary building", ...],
    steps: ["Initial Assessment", "Personalized Plan", ...],
    faqs: [{ question: "...", answer: "..." }, ...],
    relatedServices: ["best-aba-therapy-center-ahmedabad", ...],
  },
  // ... 11 more
];
```

Services list:
1. Speech Therapy
2. ABA Therapy
3. Autism
4. Hyperactive Child
5. Delayed Development
6. Seating Problem
7. Daily Learning Activity
8. Attention Disorder
9. Inferiority Complex
10. Special Education
11. Fine Motor Skills
12. Eye Coordination

### `data/branches.js`
```js
export const branches = [
  { name: "South Bopal", slug: "contact-best-child-development-center-ahmedabad", address: "...", phone: "+917600181034", mapEmbed: "..." },
  { name: "Shela", slug: "contact-shela-best-child-development-center-ahmedabad", ... },
  { name: "Sanand", slug: "contact-sanand-best-child-development-center-ahmedabad", ... },
];
```

### `data/testimonials.js`
Array of 6–8 parent testimonials with name, text, rating.

### `data/faqs.js`
FAQs grouped by category: Child Development, Therapies, Assessments, Consultation Process.

---

## Acceptance Criteria
- [ ] Tailwind config has all custom colors, fonts, animations
- [ ] `globals.css` has glass-card, gradient-btn, and animation utilities
- [ ] Header renders with full nav, mobile drawer, scroll effect
- [ ] Footer renders with 4-column layout
- [ ] All UI components render correctly in isolation
- [ ] All section components render with sample data
- [ ] ChatbotWidget shows floating WhatsApp button
- [ ] All data files export correct structures
- [ ] `npm run build` still succeeds
