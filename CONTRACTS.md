# Component Contracts & Data Shapes

All TypeScript interfaces live in `src/types/index.ts`.
Seed/static content lives in `src/data/landing.ts`.

---

## Shared Primitives

```ts
type Url = string;           // fully qualified or relative path
type ColorToken = string;    // Tailwind class or CSS colour value
```

---

## UI Primitives

### `<Button>`
File: `src/components/ui/Button.tsx`

```ts
interface ButtonProps {
  label: string;
  href?: Url;                              // renders <a> when set, else <button>
  onClick?: () => void;
  variant: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";              // default: "md"
  disabled?: boolean;
  external?: boolean;                      // adds target="_blank" rel="noopener"
}
```

### `<Badge>`
File: `src/components/ui/Badge.tsx`

```ts
interface BadgeProps {
  text: string;
  variant?: "default" | "highlight";      // default: "default"
}
```

### `<SectionWrapper>`
File: `src/components/ui/SectionWrapper.tsx`

```ts
interface SectionWrapperProps {
  id?: string;              // anchor navigation target
  background?: string;      // Tailwind bg-* class override
  children: React.ReactNode;
}
```

---

## Section Components

### `<Nav>`
File: `src/components/Nav.tsx`
Notes: Client component. Sticky. Collapses to hamburger at `<md` breakpoint.

```ts
interface NavLink {
  label: string;
  href: Url;
  external?: boolean;
}

interface NavProps {
  logo: {
    src: Url;
    alt: string;
    wordmark?: string;       // text beside the logo mark
  };
  links: NavLink[];
  cta: {
    label: string;
    href: Url;
  };
}
```

---

### `<Hero>`
File: `src/components/Hero.tsx`
Notes: Server component. Uses `next/image` for the hero graphic.

```ts
interface HeroCtaButton {
  label: string;
  href: Url;
  variant: "primary" | "secondary";
}

interface HeroProps {
  headline: string;
  subheadline: string;
  ctaButtons: HeroCtaButton[];         // 1–2 buttons
  image: {
    src: Url;
    alt: string;
    width: number;
    height: number;
  };
  badge?: string;                      // eyebrow text above the headline
}
```

---

### `<Features>` + `<FeatureCard>`
Files: `src/components/Features.tsx`, `src/components/FeatureCard.tsx`
Notes: Server components. Grid of 3–6 cards.

```ts
interface Feature {
  id: string;
  icon: string;              // lucide-react icon name (e.g. "Zap")
  title: string;
  description: string;
}

interface FeaturesProps {
  headline: string;
  subheadline?: string;
  features: Feature[];       // 3–6 items
}

interface FeatureCardProps {
  feature: Feature;
}
```

---

### `<Pricing>` + `<PricingCard>`
Files: `src/components/Pricing.tsx`, `src/components/PricingCard.tsx`
Notes: `<Pricing>` is a **Client** component (manages `billingCycle` toggle state).
`<PricingCard>` receives the current `billingCycle` and renders price accordingly.

```ts
type BillingCycle = "monthly" | "annual";

interface PricingFeatureItem {
  text: string;
  included: boolean;
}

interface PricingTier {
  id: string;
  name: string;
  price: {
    monthly: number;
    annual: number;
    currency: string;        // e.g. "USD"
    period: string;          // e.g. "/month"
  };
  description: string;
  features: PricingFeatureItem[];
  cta: {
    label: string;
    href: Url;
  };
  highlighted?: boolean;     // elevated accent card style
  badge?: string;            // e.g. "Most Popular"
}

interface PricingProps {
  headline: string;
  subheadline?: string;
  tiers: PricingTier[];      // 2–3 tiers
}

interface PricingCardProps {
  tier: PricingTier;
  billingCycle: BillingCycle;
}
```

**Price display logic:** when `billingCycle === "annual"` display `tier.price.annual`
with a strikethrough of `tier.price.monthly` to indicate the discount.

---

### `<Testimonials>` + `<TestimonialCard>`
Files: `src/components/Testimonials.tsx`, `src/components/TestimonialCard.tsx`
Notes: Server components.

```ts
interface Testimonial {
  id: string;
  quote: string;
  author: {
    name: string;
    role: string;
    company: string;
    avatar: {
      src: Url;
      alt: string;
    };
  };
  rating?: 1 | 2 | 3 | 4 | 5;
}

interface TestimonialsProps {
  headline: string;
  subheadline?: string;
  testimonials: Testimonial[];    // 3–4 items
}

interface TestimonialCardProps {
  testimonial: Testimonial;
}
```

---

### `<Footer>`
File: `src/components/Footer.tsx`
Notes: Server component.

```ts
interface FooterLinkGroup {
  title: string;
  links: NavLink[];
}

type SocialPlatform = "twitter" | "github" | "linkedin" | "youtube" | "discord";

interface SocialLink {
  platform: SocialPlatform;
  href: Url;
  label: string;              // accessible label for screen readers
}

interface FooterProps {
  logo: {
    src: Url;
    alt: string;
    wordmark?: string;
  };
  tagline?: string;
  linkGroups: FooterLinkGroup[];
  socialLinks: SocialLink[];
  copyright: string;
}
```

---

## Page-Level Data Shape

```ts
interface LandingPageData {
  nav: NavProps;
  hero: HeroProps;
  features: FeaturesProps;
  pricing: PricingProps;
  testimonials: TestimonialsProps;
  footer: FooterProps;
}
```

The singleton `landingPageData: LandingPageData` exported from `src/data/landing.ts`
is destructured directly in `src/app/page.tsx` and spread into each section component.

---

## Page Structure (`src/app/page.tsx`)

```
<Nav />               ← sticky header, full-width
<main>
  <Hero />            ← id="hero", above the fold
  <Features />        ← id="features"
  <Pricing />         ← id="pricing"
  <Testimonials />    ← id="testimonials"
</main>
<Footer />
```

---

## File Map

```
src/
├── app/
│   ├── globals.css        Tailwind v4 + CSS custom props
│   ├── layout.tsx         RootLayout with metadata
│   └── page.tsx           LandingPage — composes all sections
├── components/
│   ├── Nav.tsx            NavProps
│   ├── Hero.tsx           HeroProps
│   ├── Features.tsx       FeaturesProps
│   ├── FeatureCard.tsx    FeatureCardProps
│   ├── Pricing.tsx        PricingProps  [Client]
│   ├── PricingCard.tsx    PricingCardProps
│   ├── Testimonials.tsx   TestimonialsProps
│   ├── TestimonialCard.tsx TestimonialCardProps
│   ├── Footer.tsx         FooterProps
│   └── ui/
│       ├── Button.tsx     ButtonProps
│       ├── Badge.tsx      BadgeProps
│       └── SectionWrapper.tsx  SectionWrapperProps
├── data/
│   └── landing.ts         landingPageData: LandingPageData
└── types/
    └── index.ts           All interfaces (source of truth)
```

---

## Implementation Notes for Implementers

1. **Icon rendering** — the `feature.icon` field is a lucide-react icon name string. Install `lucide-react` and do a dynamic lookup:
   ```ts
   import * as Icons from "lucide-react";
   const Icon = Icons[feature.icon as keyof typeof Icons] as React.ElementType;
   ```

2. **Avatar images** — use `next/image` with `fill` layout inside a sized container.
   Placeholder avatars can be generated via `https://ui-avatars.com`.

3. **Pricing toggle** — `<Pricing>` owns `billingCycle` state (`useState<BillingCycle>`).
   Pass it as a prop to each `<PricingCard>`.

4. **Section IDs** — every section root element should carry the id matching its key:
   `hero`, `features`, `pricing`, `testimonials` — for smooth-scroll anchor links.

5. **Accessibility** — Nav CTA and all links need `:focus-visible` rings.
   `<SectionWrapper>` should use the appropriate landmark element (`<section>`, `<header>`, `<footer>`).

6. **No `any` types** — strict TypeScript is enforced in `tsconfig.json`.

---

## QA / Test Contracts

Each public component must have at least one test covering:
- Renders without throwing given valid props
- Key content (headline, labels, CTA text) appears in the DOM
- Interactive components (Nav mobile menu, Pricing toggle) respond correctly

Recommended test stack: **Vitest** + **@testing-library/react**.
