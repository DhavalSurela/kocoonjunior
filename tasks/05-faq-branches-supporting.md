# Task 5: FAQ, Branches, & Supporting Pages

## Objective
Build the FAQ page, 3 branch/contact pages, Students page, Feedback page, and Blog landing page.

## Prerequisites
- Task 1 (project setup) completed
- Task 2 (components + `data/faqs.js`, `data/branches.js`) completed

## Working Directory
`d:\BHAVINSIRWEB\final site\`

---

## Page 1: FAQ

### File: `app/our-faqs-on-best-child-development-center-ahmedabad/page.js`

### Sections
1. **Hero banner** — "Frequently Asked Questions"
2. **Category tabs/filters** — Child Development | Therapies | Assessments | Consultation Process
3. **FAQ Accordion** — Uses `<Accordion>` with data from `data/faqs.js`
4. **Still have questions? CTA** — "Contact us or book a free consultation"

### Content — Write 20+ FAQs across categories:

**Child Development (5+)**
- What are the signs of developmental delay?
- When should I seek professional help?
- What is early intervention? ...

**Therapies (5+)**
- What is ABA therapy?
- How does speech therapy help? ...

**Assessments (5+)**
- What happens during a child development assessment?
- How long does an assessment take? ...

**Consultation Process (5+)**
- How do I book a consultation?
- Is the first consultation free?
- What should I bring? ...

### SEO
```js
export const metadata = {
  title: "FAQs - Child Development Questions Answered | Kocoon Junior",
  description: "Find answers to common questions about child development, speech therapy, ABA therapy, assessments & consultations at Kocoon Junior Ahmedabad.",
};
```

---

## Pages 2–4: Branch / Contact Pages

### Files
- `app/contact-best-child-development-center-ahmedabad/page.js` → South Bopal
- `app/contact-shela-best-child-development-center-ahmedabad/page.js` → Shela
- `app/contact-sanand-best-child-development-center-ahmedabad/page.js` → Sanand

### Shared Template
Create `components/BranchPageTemplate.jsx`:

### Sections per branch page
1. **Hero** — "Kocoon Junior — [Branch Name]"
2. **Branch Info Card** — Address, phone, email, operating hours
3. **Google Map** — Uses `<GoogleMap>` with embed URL for each location
4. **Contact Form** — `"use client"` component with:
   - Fields: Parent Name, Phone, Email, Child's Age, Service Interested In (dropdown), Message
   - Client-side validation (required fields, phone format, email format)
   - Honeypot hidden field (if filled → form won't submit)
   - Success/error notification
   - Since static export: form action to external service (e.g., Formspree, or `mailto:` link)
5. **Other Branches** — Cards linking to the other 2 branches
6. **CTA** — Quick call button

### Branch Data (for `data/branches.js`)
```
South Bopal:
  Address: [Placeholder — user to provide real address]
  Phone: +91 7600181034
  Hours: Mon–Sat, 9:00 AM – 7:00 PM

Shela:
  Address: [Placeholder]
  Phone: +91 7600181034
  Hours: Mon–Sat, 9:00 AM – 7:00 PM

Sanand:
  Address: [Placeholder]
  Phone: +91 7600181034
  Hours: Mon–Sat, 9:00 AM – 7:00 PM
```

---

## Page 5: Students

### File: `app/students-best-child-development-center-ahmedabad/page.js`

### Sections
1. **Hero** — "Our Students — Success Stories"
2. **Success Stories Grid** — Cards with child name (anonymized), age, challenge, progress summary
3. **Stats** — Children helped, success rate, etc.
4. **CTA** — "Your child can be the next success story"

Create 6–8 realistic, anonymized success story cards (placeholder).

---

## Page 6: Feedback

### File: `app/feedback-best-child-development-center-ahmedabad/page.js`

### Sections
1. **Hero** — "What Parents Say About Us"
2. **Testimonials Grid** — Parent reviews from `data/testimonials.js` in a masonry-style grid
3. **Google Reviews embed or badge** — Show 5.0 star rating badge
4. **Share Your Feedback Form** — Name, Rating (stars), Message
5. **CTA** — "Join our family of 2000+ happy parents"

---

## Page 7: Blog Landing

### File: `app/our-blog-best-child-development-center-ahmedabad/page.js`

### Sections
1. **Hero** — "Our Blog — Parent Resources & Guides"
2. **Blog post grid** — 6 placeholder blog cards (image, title, excerpt, date, "Read More")
3. **Categories sidebar or filter** — Child Development, Therapy Tips, Parent Guides

Placeholder blog post titles:
- "5 Signs Your Child May Need Speech Therapy"
- "Understanding ABA Therapy: A Parent's Guide"
- "Early Intervention: Why Timing Matters"
- "How to Support Your Child's Development at Home"
- "What to Expect During a Child Development Assessment"
- "Managing Hyperactivity: Tips for Parents"

> Blog detail pages are out of scope — just the landing with cards.

---

## Acceptance Criteria
- [ ] FAQ page shows 20+ questions grouped by category
- [ ] All 3 branch pages render with map, info, and contact form
- [ ] Contact form validates inputs and has honeypot protection
- [ ] Students page shows success story cards
- [ ] Feedback page shows testimonials grid + feedback form
- [ ] Blog landing shows 6 placeholder post cards
- [ ] All pages are responsive
- [ ] `npm run build` succeeds
