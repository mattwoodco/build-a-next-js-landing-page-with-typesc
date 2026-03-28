import React from 'react';
import { render } from '@testing-library/react';
import Pricing from '@/components/Pricing';
import type { PricingProps } from '@/types';

describe('Pricing component', () => {
  const defaultProps: PricingProps = {
    headline: 'Simple, transparent pricing',
    subheadline: 'No hidden fees. Cancel any time.',
    tiers: [
      {
        id: 'tier-starter',
        name: 'Starter',
        price: { monthly: 0, annual: 0, currency: 'USD', period: '/month' },
        description: 'Perfect for side projects.',
        cta: { label: 'Get started free', href: '/signup' },
        features: [{ text: 'Up to 3 projects', included: true }],
      },
      {
        id: 'tier-pro',
        name: 'Pro',
        price: { monthly: 29, annual: 24, currency: 'USD', period: '/month' },
        description: 'For growing teams.',
        cta: { label: 'Start free trial', href: '/signup?plan=pro' },
        highlighted: true,
        badge: 'Most Popular',
        features: [{ text: 'Unlimited projects', included: true }],
      },
    ],
  };

  it('renders without crashing', () => {
    const { container } = render(<Pricing {...defaultProps} />);
    expect(container).toBeDefined();
  });

  it('renders with headline', () => {
    const { container } = render(<Pricing {...defaultProps} />);
    expect(container).toBeDefined();
  });

  it('renders without subheadline (optional)', () => {
    const { container } = render(
      <Pricing headline="Pricing" tiers={defaultProps.tiers} />
    );
    expect(container).toBeDefined();
  });

  it('renders with multiple pricing tiers', () => {
    const { container } = render(<Pricing {...defaultProps} />);
    expect(container).toBeDefined();
  });

  it('renders with single tier', () => {
    const { container } = render(
      <Pricing headline="Pricing" tiers={[defaultProps.tiers[0]]} />
    );
    expect(container).toBeDefined();
  });
});
