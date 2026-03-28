/**
 * Static content/seed data for the Velocity landing page.
 * Product: Velocity — a developer productivity SaaS platform.
 * Tagline: "Ship faster. Break less. Sleep more."
 */
import type { LandingPageData } from "@/types";

export const landingPageData: LandingPageData = {
  nav: {
    logo: {
      src: "/vercel.svg",
      alt: "Velocity logo",
      wordmark: "Velocity",
    },
    links: [
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "Docs", href: "#", external: true },
    ],
    cta: { label: "Get Started Free", href: "#pricing" },
  },

  hero: {
    badge: "Now in public beta",
    headline: "Ship faster. Break less. Sleep more.",
    subheadline:
      "Velocity supercharges your development workflow with AI-powered code review, automated testing, and one-click deploys — so your team can focus on building, not firefighting.",
    ctaButtons: [
      { label: "Start for free", href: "#pricing", variant: "primary" },
      { label: "See how it works", href: "#features", variant: "secondary" },
    ],
    image: {
      src: "/next.svg",
      alt: "Velocity dashboard preview",
      width: 1200,
      height: 800,
    },
  },

  features: {
    headline: "Everything your team needs to ship with confidence",
    subheadline:
      "Stop juggling a dozen tools. Velocity brings together the features that actually matter — in one place.",
    features: [
      {
        id: "ai-code-review",
        icon: "sparkles",
        title: "AI Code Review",
        description:
          "Catch bugs, security issues, and code smells before they hit production. Our AI reviews every pull request in seconds, not hours.",
      },
      {
        id: "automated-testing",
        icon: "check-circle",
        title: "Automated Testing",
        description:
          "Generate comprehensive test suites automatically. From unit tests to end-to-end scenarios — all scaffolded and ready to run.",
      },
      {
        id: "one-click-deploy",
        icon: "rocket",
        title: "One-click Deploy",
        description:
          "Push to production with a single click. Zero-downtime deployments, automatic rollbacks, and instant preview environments.",
      },
      {
        id: "realtime-collaboration",
        icon: "users",
        title: "Real-time Collaboration",
        description:
          "Code together like you're in the same room. Multiplayer editing, shared terminals, and live debugging sessions built in.",
      },
      {
        id: "analytics-dashboard",
        icon: "chart-bar",
        title: "Analytics Dashboard",
        description:
          "Track deployment frequency, lead time, MTTR, and change failure rate. All the DORA metrics your leadership team wants to see.",
      },
      {
        id: "smart-alerts",
        icon: "bell",
        title: "Smart Alerts",
        description:
          "Get woken up only when it actually matters. Velocity filters alert noise and routes issues to the right person automatically.",
      },
    ],
  },

  pricing: {
    headline: "Simple, transparent pricing",
    subheadline:
      "Start free, upgrade when you need to. No hidden fees, no surprises.",
    tiers: [
      {
        id: "starter",
        name: "Starter",
        price: {
          monthly: 0,
          annual: 0,
          currency: "USD",
          period: "/month",
        },
        description: "Perfect for side projects and solo developers.",
        cta: { label: "Get started free", href: "#" },
        features: [
          { text: "Up to 3 projects", included: true },
          { text: "AI code review (100 PRs/mo)", included: true },
          { text: "Automated test generation", included: true },
          { text: "Community support", included: true },
          { text: "1 team member", included: true },
          { text: "One-click deploys", included: false },
          { text: "Real-time collaboration", included: false },
          { text: "Analytics dashboard", included: false },
        ],
      },
      {
        id: "pro",
        name: "Pro",
        price: {
          monthly: 49,
          annual: 39,
          currency: "USD",
          period: "/month",
        },
        description: "For growing teams that ship fast and often.",
        cta: { label: "Start Pro trial", href: "#" },
        highlighted: true,
        badge: "Most popular",
        features: [
          { text: "Unlimited projects", included: true },
          { text: "AI code review (unlimited)", included: true },
          { text: "Automated test generation", included: true },
          { text: "One-click deploys", included: true },
          { text: "Real-time collaboration", included: true },
          { text: "Analytics dashboard", included: true },
          { text: "Smart alerts", included: true },
          { text: "Priority support (up to 10 members)", included: true },
        ],
      },
      {
        id: "enterprise",
        name: "Enterprise",
        price: {
          monthly: 149,
          annual: 119,
          currency: "USD",
          period: "/month",
        },
        description: "For large teams with complex requirements.",
        cta: { label: "Talk to sales", href: "#" },
        features: [
          { text: "Everything in Pro", included: true },
          { text: "SSO & SAML", included: true },
          { text: "Custom integrations", included: true },
          { text: "SLA guarantees", included: true },
          { text: "Dedicated success manager", included: true },
          { text: "On-premise option", included: true },
          { text: "Unlimited team members", included: true },
          { text: "Custom contracts", included: true },
        ],
      },
    ],
  },

  testimonials: {
    headline: "Loved by developers worldwide",
    subheadline:
      "Don't take our word for it — hear what engineering teams are saying.",
    testimonials: [
      {
        id: "t1",
        quote:
          "We cut our code review cycle time by 70% in the first month. The AI catches things our senior engineers miss, and it never gets tired or grumpy on a Friday afternoon.",
        rating: 5,
        author: {
          name: "Priya Nair",
          role: "Staff Engineer",
          company: "Nimbus Cloud",
          avatar: { src: "/next.svg", alt: "Priya Nair" },
        },
      },
      {
        id: "t2",
        quote:
          "Velocity's one-click deploys and automatic rollbacks gave us the confidence to ship every day. We went from weekly releases to 10+ deploys per day without a single major incident.",
        rating: 5,
        author: {
          name: "Marcus Chen",
          role: "CTO",
          company: "Loopback Labs",
          avatar: { src: "/next.svg", alt: "Marcus Chen" },
        },
      },
      {
        id: "t3",
        quote:
          "The smart alerts alone paid for the subscription. I used to wake up at 3am to noise. Now I only get paged when something actually needs my attention. I sleep like a human again.",
        rating: 5,
        author: {
          name: "Elin Johansson",
          role: "Platform Engineer",
          company: "Gridline Systems",
          avatar: { src: "/next.svg", alt: "Elin Johansson" },
        },
      },
    ],
  },

  footer: {
    logo: {
      src: "/vercel.svg",
      alt: "Velocity logo",
      wordmark: "Velocity",
    },
    tagline:
      "The developer productivity platform that helps teams ship faster, break less, and sleep more.",
    linkGroups: [
      {
        title: "Product",
        links: [
          { label: "Features", href: "#features" },
          { label: "Pricing", href: "#pricing" },
          { label: "Changelog", href: "#" },
          { label: "Roadmap", href: "#" },
        ],
      },
      {
        title: "Developers",
        links: [
          { label: "Documentation", href: "#" },
          { label: "API Reference", href: "#" },
          { label: "GitHub", href: "#", external: true },
          { label: "Status", href: "#" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About", href: "#" },
          { label: "Blog", href: "#" },
          { label: "Careers", href: "#" },
          { label: "Contact", href: "#" },
        ],
      },
    ],
    socialLinks: [
      { platform: "twitter", href: "#", label: "Follow us on Twitter" },
      { platform: "github", href: "#", label: "View our GitHub" },
      { platform: "linkedin", href: "#", label: "Connect on LinkedIn" },
      { platform: "discord", href: "#", label: "Join our Discord" },
    ],
    copyright: `© ${new Date().getFullYear()} Velocity, Inc. All rights reserved.`,
  },
};
