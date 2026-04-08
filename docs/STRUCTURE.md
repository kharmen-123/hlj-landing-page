# Project Structure

## Folder Structure

```
hlj-landing-page/
├── docs/                          # Project documentation (this folder)
│   ├── PROJECT_OVERVIEW.md
│   ├── ASSUMPTIONS.md
│   ├── SCOPE.md
│   ├── STRUCTURE.md
│   ├── TRACKING_PLAN.md
│   └── DEPLOYMENT.md
│
├── public/
│   └── images/                    # Static images (logos, hero, testimonials)
│
├── src/
│   ├── app/                       # Next.js App Router
│   │   ├── layout.tsx             # Root layout (fonts, metadata, analytics)
│   │   ├── page.tsx               # Home page — composes section components
│   │   ├── apply/
│   │   │   └── page.tsx           # Pre-qualification form page
│   │   ├── documents/
│   │   │   └── page.tsx           # Document checklist page
│   │   ├── privacy/
│   │   │   └── page.tsx           # Privacy policy page
│   │   ├── thank-you/
│   │   │   └── page.tsx           # Post-submission confirmation
│   │   └── globals.css            # Tailwind base + CSS variables
│   │
│   ├── components/
│   │   ├── sections/              # Full-width page sections (one file per section)
│   │   │   ├── Hero.tsx
│   │   │   ├── TrustBar.tsx
│   │   │   ├── HowItWorks.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── RepaymentCalculator.tsx
│   │   │   ├── AffordabilityCalculator.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   ├── FAQ.tsx
│   │   │   ├── ContactCTA.tsx
│   │   │   └── Footer.tsx
│   │   │
│   │   └── ui/                    # shadcn primitives (auto-generated, do not edit)
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── badge.tsx
│   │       ├── accordion.tsx
│   │       ├── tabs.tsx
│   │       ├── separator.tsx
│   │       ├── dialog.tsx
│   │       └── dropdown-menu.tsx
│   │
│   ├── content/                   # Static content / copy (JSON or TS)
│   │   ├── faq.ts                 # FAQ question/answer pairs
│   │   ├── testimonials.ts        # Client quotes
│   │   ├── services.ts            # Service descriptions
│   │   └── site.ts                # Site-wide metadata (name, tagline, contact)
│   │
│   └── lib/
│       └── utils.ts               # shadcn cn() utility + shared helpers
│
├── .env.local                     # Local environment variables (never commit)
├── .env.example                   # Template for required env vars (safe to commit)
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── pnpm-lock.yaml
```

---

## Section Composition Rules

1. **One file per section.** Each section in `src/components/sections/` maps to exactly one visual block on the page. No section file should render more than one distinct section.

2. **Sections are composed in `page.tsx`.** The home page (`src/app/page.tsx`) imports and sequences all sections. Sections themselves have no routing logic.

3. **Sections own their layout.** Each section component is responsible for its own padding, max-width, and background. Use `w-full` at the section level and `max-w-5xl mx-auto` for content containers.

4. **No data fetching in sections.** Sections receive props or import from `src/content/`. They do not call APIs or use `use client` unless interactivity is required (calculators, FAQ accordion).

5. **shadcn primitives go in `ui/`.** Never build custom button/card/input components from scratch. Use shadcn primitives and extend via props or `className`.

---

## Content Management Approach

Content is managed as **TypeScript files in `src/content/`**. This keeps copy co-located with the codebase, benefits from type-checking, and avoids a CMS dependency at this stage.

Each content file exports typed arrays or objects, e.g.:

```ts
// src/content/faq.ts
export const faqs = [
  {
    question: "How long does bond approval take?",
    answer: "Most applications receive a response within 5–7 business days."
  },
  // ...
]
```

When content volume grows or non-technical editing is needed, migrate to a headless CMS (e.g. Sanity, Contentful) in a future phase — content files provide a clean migration path.
