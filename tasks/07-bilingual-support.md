# Task 7: Bilingual Support (English + Hindi)

## Objective
Add English ↔ Hindi language switching to the entire website. All user-visible text should be translatable.

## Prerequisites
- Tasks 1–5 completed (all pages exist with English content)

## Working Directory
`d:\BHAVINSIRWEB\final site\`

---

## Architecture

### Approach: Client-side i18n with React Context
Since the site is statically exported, we use a client-side approach:
1. **`LanguageContext`** — React context providing current language + toggle function
2. **`useTranslation()`** hook — returns `t(key)` function
3. **JSON files** — `i18n/en.json` and `i18n/hi.json` with all translatable strings
4. **localStorage** — persists language preference

> [!NOTE]
> This approach means the HTML source will always be in English (for SEO), and Hindi is applied dynamically via JavaScript.

---

## Implementation

### `i18n/LanguageContext.js` — `"use client"`
```jsx
"use client";
import { createContext, useContext, useState, useEffect } from "react";
import en from "./en.json";
import hi from "./hi.json";

const translations = { en, hi };

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");
  
  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved) setLang(saved);
  }, []);

  const toggleLanguage = () => {
    const next = lang === "en" ? "hi" : "en";
    setLang(next);
    localStorage.setItem("lang", next);
    document.documentElement.lang = next;
  };

  const t = (key) => translations[lang]?.[key] || translations["en"][key] || key;

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useTranslation = () => useContext(LanguageContext);
```

### Wrap in `app/layout.js`
```jsx
import { LanguageProvider } from "@/i18n/LanguageContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <Header />
          {children}
          <Footer />
          <ChatbotWidget />
        </LanguageProvider>
      </body>
    </html>
  );
}
```

### Language Toggle in Header
The existing `EN | हि` button in the Header should call `toggleLanguage()`.

---

## Translation JSON Files

### `i18n/en.json` — structure:
```json
{
  "nav.home": "Home",
  "nav.about": "About Us",
  "nav.services": "Services",
  "nav.students": "Our Students",
  "nav.feedback": "Feedback",
  "nav.blog": "Our Blog",
  "nav.faq": "FAQs",
  "nav.branches": "Branches",
  "nav.cta": "Book a Free Consultation",
  "hero.title": "Expert Child Development Services in Ahmedabad",
  "hero.subtitle": "Speech Therapy, ABA Therapy & comprehensive child development support...",
  "hero.cta": "Book a Free Consultation",
  "stats.parents": "Benefited Parents",
  "stats.centers": "Centers in Ahmedabad",
  "stats.rating": "Star Google Rating",
  // ... all UI strings
  "footer.copyright": "© 2024 Kocoon Junior. All rights reserved.",
  // Service names, descriptions, FAQs, etc.
}
```

### `i18n/hi.json` — Hindi translations:
```json
{
  "nav.home": "होम",
  "nav.about": "हमारे बारे में",
  "nav.services": "सेवाएं",
  "nav.students": "हमारे छात्र",
  "nav.feedback": "प्रतिक्रिया",
  "nav.blog": "हमारा ब्लॉग",
  "nav.faq": "अक्सर पूछे जाने वाले प्रश्न",
  "nav.branches": "शाखाएं",
  "nav.cta": "मुफ्त परामर्श बुक करें",
  "hero.title": "अहमदाबाद में विशेषज्ञ बाल विकास सेवाएं",
  // ... all strings in Hindi
}
```

### Scope of Translation
Translate ALL user-visible text:
- Navigation items
- Hero text, CTAs
- Section headings and descriptions
- Service names and short descriptions
- FAQ questions and answers
- Branch info labels (Address, Phone, Hours)
- Form labels and placeholders
- Footer text
- Button labels

---

## Update Components
Every component displaying text should use `t()`:

```jsx
const { t } = useTranslation();
return <h1>{t("hero.title")}</h1>;
```

Components that need updating:
- Header (all nav items, CTA)
- Footer (all sections)
- Hero, ServicesGrid, WhyChooseUs, CTABanner
- Accordion labels
- BranchPageTemplate (labels, form)
- All page content sections

> [!WARNING]
> Components using `t()` must be client components (`"use client"`). For server components with translatable content, wrap the translatable parts in a small client component.

---

## Acceptance Criteria
- [ ] Language toggle visible in header and footer
- [ ] Clicking toggle switches ALL visible text between English and Hindi
- [ ] Language preference persists on page reload (localStorage)
- [ ] `<html lang>` attribute updates dynamically
- [ ] Navigation, headings, CTAs, form labels all translate
- [ ] Service names and descriptions translate
- [ ] FAQ questions and answers translate
- [ ] Default language is English
- [ ] `npm run build` succeeds
