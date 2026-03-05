# Task 9: Verification, Polish & Deployment

## Objective
Final quality check — build verification, responsive testing, performance optimization, visual polish, and deployment documentation for cPanel.

## Prerequisites
- ALL Tasks 1–8 completed

## Working Directory
`d:\BHAVINSIRWEB\final site\`

---

## Part A: Build Verification

### 1. Clean Build
```bash
rm -rf .next out node_modules/.cache
npm run build
```
- Must complete with 0 errors
- Verify `out/` folder is generated
- Check all HTML files exist in `out/` matching every route

### 2. Serve Static Export Locally
```bash
npx -y serve out
```
- Open in browser, click through EVERY page
- Check for broken links, missing images, console errors

### 3. Route Verification Checklist
Manually visit each URL and confirm it loads:

| URL | Page |
|---|---|
| `/` | Home |
| `/about-best-child-development-center-ahmedabad` | About |
| `/services-best-child-development-center-ahmedabad` | Services Hub |
| `/services/best-speech-therapy-center-ahmedabad` | Speech Therapy |
| `/services/best-aba-therapy-center-ahmedabad` | ABA Therapy |
| `/services/best-autism-center-ahmedabad` | Autism |
| `/services/best-hyperactive-child-center-ahmedabad` | Hyperactive Child |
| `/services/best-delayed-development-center-ahmedabad` | Delayed Development |
| `/services/best-seating-problem-center-ahmedabad` | Seating Problem |
| `/services/best-daily-learning-activity-center-ahmedabad` | Daily Learning Activity |
| `/services/best-attention-disorder-center-ahmedabad` | Attention Disorder |
| `/services/best-inferiority-complex-center-ahmedabad` | Inferiority Complex |
| `/services/best-special-education-center-ahmedabad` | Special Education |
| `/services/best-fine-motor-skills-center-ahmedabad` | Fine Motor Skills |
| `/services/best-eye-coordination-center-ahmedabad` | Eye Coordination |
| `/students-best-child-development-center-ahmedabad` | Students |
| `/feedback-best-child-development-center-ahmedabad` | Feedback |
| `/our-blog-best-child-development-center-ahmedabad` | Blog |
| `/our-faqs-on-best-child-development-center-ahmedabad` | FAQ |
| `/contact-best-child-development-center-ahmedabad` | South Bopal |
| `/contact-shela-best-child-development-center-ahmedabad` | Shela |
| `/contact-sanand-best-child-development-center-ahmedabad` | Sanand |

---

## Part B: Responsive Testing

Test at these breakpoints using browser DevTools:

| Device | Width | Check |
|---|---|---|
| iPhone SE | 375px | Nav hamburger, readable text, touch targets |
| iPhone 14 | 390px | Hero layout, CTAs clickable |
| iPad Mini | 768px | 2-col grids, nav behavior |
| iPad Pro | 1024px | Layout transition to desktop |
| Desktop | 1280px | Full layout, hover effects |
| Large Desktop | 1920px | Content centered, not stretched |

Key items to verify at each size:
- [ ] No horizontal scroll
- [ ] Text is readable (min 16px body)
- [ ] CTAs are tappable (min 44px touch target)
- [ ] Images scale properly
- [ ] Navigation works (hamburger on mobile, full nav on desktop)
- [ ] Forms are usable

---

## Part C: Performance Optimization

### Image Optimization
- Ensure all images are WebP format
- Use `loading="lazy"` on all below-fold images
- Hero image should be eager-loaded
- Set explicit `width` and `height` on all `<Image>` components

### CSS/JS
- Tailwind purges unused classes automatically
- Verify no large unused JS bundles in `out/_next/`

### Fonts
- Google Fonts loaded via `next/font` (no external requests)
- Verify `font-display: swap` is applied

### Target Scores
Run through PageSpeed Insights (https://pagespeed.web.dev/):
- **Mobile**: ≥ 90
- **Desktop**: ≥ 95

If scores are low, investigate:
- Large images → compress further
- Render-blocking resources → defer non-critical CSS
- Layout shifts → add dimensions to images/ads

---

## Part D: Visual Polish

### Animations
- [ ] Hero stats counter animates on page load
- [ ] Service cards fade-up on scroll
- [ ] Testimonial slider auto-advances smoothly
- [ ] WhatsApp button has subtle pulse
- [ ] CTAs have hover scale/glow effect

### Consistency
- [ ] All headings use Outfit font
- [ ] All body text uses Inter font
- [ ] Color palette is consistent (no rogue colors)
- [ ] Spacing is consistent between sections
- [ ] All pages have consistent header + footer

### Visual Comparison
- Open Butterfly Learnings side-by-side
- Ensure design quality is comparable or better

---

## Part E: Deployment Documentation

### Create `DEPLOYMENT.md` in project root:

```md
# Deployment Guide — Kocoon Junior Website

## Build
npm run build

## Output
The `out/` folder contains the complete static website.

## Deploy to cPanel
1. Log in to cPanel
2. Open File Manager
3. Navigate to `public_html/`
4. Delete existing website files (backup first!)
5. Upload all contents of the `out/` folder to `public_html/`
6. Ensure `index.html` is in the root of `public_html/`

## DNS / SSL
- Point domain to cPanel server IP
- Enable SSL via cPanel → SSL/TLS or Let's Encrypt

## Post-Deployment Checklist
- [ ] All pages load with correct URLs
- [ ] HTTPS is working
- [ ] Google Search Console: submit sitemap.xml
- [ ] Google Business Profile: update website URL
- [ ] Test contact forms
- [ ] Test WhatsApp button
```

---

## Acceptance Criteria
- [ ] `npm run build` completes with 0 errors
- [ ] All 22 routes render correctly in static serve
- [ ] No broken links or missing images
- [ ] Responsive at all breakpoints
- [ ] PageSpeed Mobile ≥ 90, Desktop ≥ 95
- [ ] All animations working
- [ ] Language toggle functional
- [ ] Forms and WhatsApp button work
- [ ] `DEPLOYMENT.md` created
- [ ] Visual quality comparable to Butterfly Learnings
