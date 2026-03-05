# Task 3: Home Page

## Objective
Build the complete home page (`/`) — the most important page of the Kocoon Junior website. It should be visually stunning, on par with [butterflylearnings.com](https://www.butterflylearnings.com).

## Prerequisites
- Task 1 (project setup) completed
- Task 2 (design system + components) completed

## Working Directory
`d:\BHAVINSIRWEB\final site\`

## File to Edit
`app/page.js`

---

## Page Sections (top to bottom)

### 1. Hero Section
- Uses `<Hero>` component
- Full-width gradient background (primary blue → deep blue) with decorative floating shapes
- **Heading**: "Expert Child Development Services in Ahmedabad"
- **Subtext**: "Speech Therapy, ABA Therapy & comprehensive child development support. Trusted by 2000+ parents across 3 centers."
- **CTA**: "Book a Free Consultation" → `tel:+917600181034`
- **Stats bar**: `2000+ Benefited Parents` | `3 Centers in Ahmedabad` | `5.0★ Google Rating`
- Generate a hero image using AI image tool if needed: a warm, professional illustration of children learning and playing in a therapy center

### 2. About Snippet
- Mission statement (2–3 sentences about Kocoon Junior's approach)
- Image on one side, text on the other (alternating layout)
- "Learn More" link → `/about-best-child-development-center-ahmedabad`

### 3. Services Grid
- Uses `<ServicesGrid>` with `limit={6}` showing top 6 services
- Cards: Speech Therapy, ABA Therapy, Autism, Special Education, Occupational Therapy, Delayed Development
- Each card links to its detail page under `/services/...`
- "View All Services" button → `/services-best-child-development-center-ahmedabad`

### 4. Why Choose Us
- Uses `<WhyChooseUs>` component
- Trust signals:
  - 🎓 Experienced & Certified Team
  - 🔬 Evidence-Based Therapies
  - 👶 Personalized Treatment Plans
  - 👨‍👩‍👧 Parent Counseling & Support
  - 📍 3 Convenient Locations in Ahmedabad
  - ⭐ 5.0 Star Google Rating

### 5. Testimonials
- Uses `<TestimonialSlider>` with data from `data/testimonials.js`
- At least 4 testimonials with parent name, feedback text, star rating
- Write realistic, warm testimonials (placeholder content)

### 6. Branches Preview
- 3 `<BranchCard>` components for South Bopal, Shela, Sanand
- Each showing name, short address, phone, link to branch page

### 7. CTA Banner
- Uses `<CTABanner>`
- "Your Child Deserves the Best Care — Book a Free Consultation Today"
- Phone CTA button

### 8. Early Intervention Section (optional)
- Brief section about the importance of early intervention
- 2–3 bullet points with icons
- Mirrors content from the current site's "Early Intervention Program" section

---

## SEO (basic — Task 6 will enhance)
```js
export const metadata = {
  title: "Expert Child Development Services in Ahmedabad | Kocoon Junior",
  description: "Kocoon Junior offers Speech Therapy, ABA Therapy, Autism support & child development services in Ahmedabad. 2000+ parents trust us. Book a free consultation.",
};
```

## Acceptance Criteria
- [ ] Home page renders all 7–8 sections
- [ ] Hero has gradient background, stats, and CTA
- [ ] Services grid shows 6 cards linking to correct service pages
- [ ] Testimonial slider auto-advances and is swipeable
- [ ] Branch cards link to correct contact pages
- [ ] Page is fully responsive (test at 375px, 768px, 1280px)
- [ ] Animations trigger on scroll (fade-up, counter)
- [ ] `npm run build` succeeds
