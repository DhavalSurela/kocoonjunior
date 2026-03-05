# Task 8: Chatbot Widget & Contact Forms

## Objective
Implement the WhatsApp floating chat button and ensure all contact forms work with spam protection.

## Prerequisites
- Task 2 completed (ChatbotWidget component exists, at least as skeleton)
- Tasks 3–5 completed (pages with forms exist)

## Working Directory
`d:\BHAVINSIRWEB\final site\`

---

## Part A: WhatsApp Chat Widget

### `components/ChatbotWidget.jsx` — `"use client"`

**Design**:
- Fixed position: bottom-right, 24px from edges
- Green WhatsApp icon (#25D366) in a circular button (56px)
- Subtle pulse animation to draw attention
- On hover: scales up slightly + shows tooltip "Chat with us"
- On click: opens `https://wa.me/917600181034?text=Hi, I would like to know about child development services at Kocoon Junior.`
- Mobile: slightly smaller (48px), 16px from edges
- z-index high enough to be above all content

**Optional enhancement** — Expandable panel:
- Click opens a small panel with 3–4 quick action buttons:
  - "Book a Consultation"
  - "Ask about Speech Therapy"
  - "Ask about ABA Therapy"
  - "General Question"
- Each opens WhatsApp with a different pre-filled message
- Panel closes on outside click or X button

---

## Part B: Contact Forms

### Form Component: `components/ContactForm.jsx` — `"use client"`

**Fields**:
| Field | Type | Required | Validation |
|---|---|---|---|
| Parent Name | text | ✅ | Min 2 chars |
| Phone Number | tel | ✅ | Indian format: 10 digits |
| Email | email | ❌ | Valid email format |
| Child's Age | number | ❌ | 0–18 |
| Service Interested In | select dropdown | ❌ | List of 12 services |
| Message | textarea | ❌ | Max 500 chars |
| Honeypot | hidden text | ❌ | Must be empty |

**Behavior**:
- Client-side validation with inline error messages
- Honeypot field: hidden via CSS (`opacity: 0; position: absolute; top: -9999px`). If filled → silently reject
- On submit (since static site, choose one):
  - **Option A**: `mailto:` link pre-filled with form data
  - **Option B**: Integration with [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/) (free tier)
  - **Option C**: WhatsApp redirect with form data in message
- Success state: green checkmark + "Thank you! We'll contact you soon."
- Loading state: spinner on submit button

**Accessibility**:
- All fields have `<label>` elements
- Error messages linked via `aria-describedby`
- Focus trap on validation errors

### Feedback Form: `components/FeedbackForm.jsx` — `"use client"`

**Fields**:
| Field | Type | Required |
|---|---|---|
| Name | text | ✅ |
| Rating | 1–5 stars (clickable) | ✅ |
| Feedback | textarea | ✅ |

Same spam protection and submit behavior as ContactForm.

---

## Part C: Integration Checklist

Ensure forms are present on these pages:
- [ ] `contact-best-child-development-center-ahmedabad/page.js` — ContactForm
- [ ] `contact-shela-best-child-development-center-ahmedabad/page.js` — ContactForm
- [ ] `contact-sanand-best-child-development-center-ahmedabad/page.js` — ContactForm
- [ ] `feedback-best-child-development-center-ahmedabad/page.js` — FeedbackForm

Ensure ChatbotWidget renders on all pages (should already be in `layout.js`).

---

## Acceptance Criteria
- [ ] WhatsApp button visible on all pages, bottom-right
- [ ] WhatsApp button opens correct pre-filled message
- [ ] Contact forms validate all required fields
- [ ] Phone validation accepts Indian format
- [ ] Honeypot field is invisible to users
- [ ] Form submission works (via chosen method)
- [ ] Success/error states display correctly
- [ ] Feedback form star rating works
- [ ] Mobile touch targets are adequate (min 44px)
- [ ] `npm run build` succeeds
