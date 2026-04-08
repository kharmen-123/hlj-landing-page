# Tracking Plan

## Overview

This document defines the analytics and event tracking strategy for the HLJ Landing Page. All items marked **[PENDING]** require configuration before or after launch.

---

## Analytics Platforms

### Google Analytics 4 (GA4)

| Setting | Value |
|---|---|
| Property name | HLJ Landing Page |
| Measurement ID | `[PENDING — add to .env.local as NEXT_PUBLIC_GA_ID]` |
| Implementation | Via `@next/third-parties` or `next/script` in `layout.tsx` |
| Status | **[PENDING]** |

Setup steps:
1. Create a GA4 property at [analytics.google.com](https://analytics.google.com)
2. Copy the Measurement ID (format: `G-XXXXXXXXXX`)
3. Add to `.env.local`: `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX`
4. Add the GA snippet to `src/app/layout.tsx`

### Vercel Analytics

| Setting | Value |
|---|---|
| Package | `@vercel/analytics` |
| Implementation | `<Analytics />` component in `layout.tsx` |
| Cost | Included in Vercel free tier (limited) |
| Status | **[PENDING — add package post-deploy]** |

Setup:
```bash
pnpm add @vercel/analytics
```

Then in `src/app/layout.tsx`:
```tsx
import { Analytics } from '@vercel/analytics/react'
// ...
<Analytics />
```

---

## Event Tracking

All custom events use GA4's `gtag('event', ...)` pattern or a thin wrapper.

### Core Events

| Event Name | Trigger | Parameters |
|---|---|---|
| `cta_click` | Any primary CTA button clicked | `{ location: 'hero' \| 'contact' \| 'trust_bar' }` |
| `calculator_used` | User interacts with repayment or affordability calculator | `{ calculator_type: 'repayment' \| 'affordability' }` |
| `form_start` | User begins filling out the pre-qual form | `{ form_name: 'pre_qualification' }` |
| `form_submit` | Form successfully submitted | `{ form_name: 'pre_qualification' }` |
| `form_error` | Form submission fails or validation error shown | `{ form_name: 'pre_qualification', error: string }` |
| `faq_expand` | User expands a FAQ item | `{ question: string }` |
| `document_checklist_view` | User navigates to `/documents` | *(pageview automatic)* |
| `whatsapp_click` | User clicks WhatsApp contact link | `{ source: string }` |
| `phone_click` | User clicks phone number | `{ source: string }` |

---

## Form Submission Tracking

| Step | Implementation |
|---|---|
| Capture submission | On successful POST from `/apply` form |
| Fire GA4 event | `gtag('event', 'form_submit', { form_name: 'pre_qualification' })` |
| Redirect | Send user to `/thank-you` page |
| Thank-you pageview | GA4 records `/thank-you` as a conversion pageview |

Configure `/thank-you` as a **GA4 Conversion Event** in the GA4 dashboard by marking the `page_view` for that path as a goal.

---

## Conversion Goals

| Goal | Measurement Method | Status |
|---|---|---|
| Pre-qualification form submitted | `form_submit` event + `/thank-you` pageview | **[PENDING]** |
| CTA button clicked (hero) | `cta_click` event with `location: hero` | **[PENDING]** |
| Calculator interaction | `calculator_used` event | **[PENDING]** |
| WhatsApp contact initiated | `whatsapp_click` event | **[PENDING]** |
| Document checklist viewed | `/documents` pageview | **[PENDING]** |

---

## Privacy & Consent

- GA4 must be loaded **only after user consent** if a cookie banner is implemented (required under POPIA for SA users).
- Vercel Analytics is cookieless by default and does not require consent.
- If a consent banner is added, use a consent state flag before initialising `gtag`.

**[PENDING — confirm consent banner requirement with operator]**
