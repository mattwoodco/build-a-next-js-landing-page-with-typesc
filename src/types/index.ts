/**
 * TypeScript interfaces and data models for the landing page.
 * All types are strictly defined — no `any` usage.
 */

// ---------------------------------------------------------------------------
// Shared primitives
// ---------------------------------------------------------------------------

/** A URL string (fully qualified or relative path) */
export type Url = string;

/** A valid hex, rgb, or Tailwind-compatible colour token */
export type ColorToken = string;

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

export interface NavLink {
  label: string;
  href: Url;
  /** Opens in a new tab */
  external?: boolean;
}

export interface NavProps {
  logo: {
    src: Url;
    alt: string;
    /** Optional text beside the logo mark */
    wordmark?: string;
  };
  links: NavLink[];
  cta: {
    label: string;
    href: Url;
  };
}

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------

export interface HeroCtaButton {
  label: string;
  href: Url;
  /** Primary = filled, secondary = outlined */
  variant: "primary" | "secondary";
}

export interface HeroProps {
  headline: string;
  subheadline: string;
  ctaButtons: HeroCtaButton[];
  image: {
    src: Url;
    alt: string;
    width: number;
    height: number;
  };
  /** Optional badge/eyebrow text shown above the headline */
  badge?: string;
}

// ---------------------------------------------------------------------------
// Features
// ---------------------------------------------------------------------------

export interface Feature {
  id: string;
  icon: string; // SVG path data or lucide-react icon name
  title: string;
  description: string;
}

export interface FeaturesProps {
  headline: string;
  subheadline?: string;
  features: Feature[];
}

export interface FeatureCardProps {
  feature: Feature;
}

// ---------------------------------------------------------------------------
// Pricing
// ---------------------------------------------------------------------------

export interface PricingFeatureItem {
  text: string;
  included: boolean;
}

export interface PricingTier {
  id: string;
  name: string;
  price: {
    monthly: number;
    annual: number;
    /** e.g. "USD" */
    currency: string;
    /** e.g. "/month" */
    period: string;
  };
  description: string;
  features: PricingFeatureItem[];
  cta: {
    label: string;
    href: Url;
  };
  /** Visually highlighted as the recommended option */
  highlighted?: boolean;
  badge?: string;
}

export type BillingCycle = "monthly" | "annual";

export interface PricingProps {
  headline: string;
  subheadline?: string;
  tiers: PricingTier[];
}

export interface PricingCardProps {
  tier: PricingTier;
  billingCycle: BillingCycle;
}

// ---------------------------------------------------------------------------
// Testimonials
// ---------------------------------------------------------------------------

export interface Testimonial {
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
  /** Optional star rating 1–5 */
  rating?: 1 | 2 | 3 | 4 | 5;
}

export interface TestimonialsProps {
  headline: string;
  subheadline?: string;
  testimonials: Testimonial[];
}

export interface TestimonialCardProps {
  testimonial: Testimonial;
}

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------

export interface FooterLinkGroup {
  title: string;
  links: NavLink[];
}

export interface SocialLink {
  platform: "twitter" | "github" | "linkedin" | "youtube" | "discord";
  href: Url;
  label: string;
}

export interface FooterProps {
  logo: NavProps["logo"];
  tagline?: string;
  linkGroups: FooterLinkGroup[];
  socialLinks: SocialLink[];
  copyright: string;
}

// ---------------------------------------------------------------------------
// Page-level data
// ---------------------------------------------------------------------------

/** Top-level data shape that feeds the entire landing page */
export interface LandingPageData {
  nav: NavProps;
  hero: HeroProps;
  features: FeaturesProps;
  pricing: PricingProps;
  testimonials: TestimonialsProps;
  footer: FooterProps;
}

// ---------------------------------------------------------------------------
// Shared UI component props
// ---------------------------------------------------------------------------

export interface ButtonProps {
  label: string;
  href?: Url;
  onClick?: () => void;
  variant: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  /** Renders as <a> when href is provided, otherwise <button> */
  external?: boolean;
}

export interface SectionWrapperProps {
  id?: string;
  /** Tailwind background class override */
  background?: string;
  children: React.ReactNode;
}

export interface BadgeProps {
  text: string;
  variant?: "default" | "highlight";
}
