# Task 1: Project Setup

## Objective
Initialize a Next.js 14 project with App Router, Tailwind CSS v3, and Google Fonts. Set up the folder structure for the entire Kocoon Junior website.

## Working Directory
`d:\BHAVINSIRWEB\final site\`

## Steps

### 1. Initialize Next.js Project
```bash
npx -y create-next-app@latest ./ --js --app --tailwind --eslint --no-src-dir --import-alias "@/*" --no-turbopack
```
> If the directory is not empty, move `prd.txt` and `tasks/` out temporarily, init, then move back.

### 2. Configure `next.config.js` for Static Export
```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true, // Required for static export
  },
  trailingSlash: false,
};

module.exports = nextConfig;
```

### 3. Set Up Google Fonts in `app/layout.js`
- Use `next/font/google` to load **Outfit** (headings) and **Inter** (body)
- Apply via CSS variables: `--font-heading` and `--font-body`

### 4. Create Folder Structure
```
app/
  layout.js
  page.js
  globals.css
  about-best-child-development-center-ahmedabad/page.js
  services-best-child-development-center-ahmedabad/page.js
  services/
    best-speech-therapy-center-ahmedabad/page.js
    best-aba-therapy-center-ahmedabad/page.js
    best-autism-center-ahmedabad/page.js
    best-hyperactive-child-center-ahmedabad/page.js
    best-delayed-development-center-ahmedabad/page.js
    best-seating-problem-center-ahmedabad/page.js
    best-daily-learning-activity-center-ahmedabad/page.js
    best-attention-disorder-center-ahmedabad/page.js
    best-inferiority-complex-center-ahmedabad/page.js
    best-special-education-center-ahmedabad/page.js
    best-fine-motor-skills-center-ahmedabad/page.js
    best-eye-coordination-center-ahmedabad/page.js
  students-best-child-development-center-ahmedabad/page.js
  feedback-best-child-development-center-ahmedabad/page.js
  our-blog-best-child-development-center-ahmedabad/page.js
  our-faqs-on-best-child-development-center-ahmedabad/page.js
  contact-best-child-development-center-ahmedabad/page.js
  contact-shela-best-child-development-center-ahmedabad/page.js
  contact-sanand-best-child-development-center-ahmedabad/page.js
components/
  layout/
  ui/
  sections/
data/
i18n/
lib/
public/
  images/
    hero/
    services/
    team/
    icons/
```

### 5. Create Placeholder Pages
Each route's `page.js` should export a minimal component:
```jsx
export default function PageName() {
  return <div>Page Name — Coming Soon</div>;
}
```

### 6. Verify Setup
```bash
npm run dev       # Dev server starts without errors
npm run build     # Static export to out/ succeeds
```

## Acceptance Criteria
- [ ] `npm run dev` starts successfully
- [ ] `npm run build` produces `out/` folder with no errors
- [ ] All route folders exist with placeholder `page.js`
- [ ] Tailwind CSS is working (test with a utility class)
- [ ] Google Fonts (Outfit, Inter) load correctly
- [ ] `next.config.js` has `output: 'export'` and `images.unoptimized: true`
