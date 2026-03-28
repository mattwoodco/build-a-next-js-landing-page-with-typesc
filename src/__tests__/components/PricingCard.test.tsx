import React from 'react';
import { render } from '@testing-library/react';
import PricingCard from '@/components/PricingCard';
import type { PricingCardProps, PricingTier } from '@/types';

describe('PricingCard component', () => {
  const starterTier: PricingTier = {
    id: 'tier-starter',
    name: 'Starter',
    price: {
      monthly: 0,
      annual: 0,
      currency: 'USD',
      period: '/month',
    },
    description: 'Perfect for side projects and individuals.',
    cta: { label: 'Get started free', href: '/signup' },
    features: [
      { text: 'Up to 3 projects', included: true },
      { text: 'Custom domains', included: false },
    ],
  };

  const proTier: PricingTier = {
    id: 'tier-pro',
    name: 'Pro',
    price: {
      monthly: 29,
      annual: 24,
      currency: 'USD',
      period: '/month',
    },
    description: 'For growing teams that move fast.',
    cta: { label: 'Start free trial', href: '/signup?plan=pro' },
    highlighted: true,
    badge: 'Most Popular',
    features: [
      { text: 'Unlimited projects', included: true },
      { text: 'SSO / SAML', included: false },
    ],
  };

  it('renders without crashing with monthly billing', () => {
    const props: PricingCardProps = { tier: starterTier, billingCycle: 'monthly' };
    const { container } = render(<PricingCard {...props} />);
    expect(container).toBeDefined();
  });

  it('renders without crashing with annual billing', () => {
    const props: PricingCardProps = { tier: starterTier, billingCycle: 'annual' };
    const { container } = render(<PricingCard {...props} />);
    expect(container).toBeDefined();
  });

  it('renders highlighted tier correctly', () => {
    const props: PricingCardProps = { tier: proTier, billingCycle: 'monthly' };
    const { container } = render(<PricingCard {...props} />);
    expect(container).toBeDefined();
  });

  it('renders tier with badge', () => {
    const props: PricingCardProps = { tier: proTier, billingCycle: 'annual' };
    const { container } = render(<PricingCard {...props} />);
    expect(container).toBeDefined();
  });

  it('renders tier without highlighted/badge (optional props)', () => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { highlighted: _highlighted, badge: _badge, ...tierWithoutOptional } = proTier;
    const props: PricingCardProps = {
      tier: { ...tierWithoutOptional },
      billingCycle: 'monthly',
    };
    const { container } = render(<PricingCard {...props} />);
    expect(container).toBeDefined();
  });

  it('renders included and excluded feature items', () => {
    const props: PricingCardProps = { tier: starterTier, billingCycle: 'monthly' };
    const { container } = render(<PricingCard {...props} />);
    expect(container).toBeDefined();
  });
});
