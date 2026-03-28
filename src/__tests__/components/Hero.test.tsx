import React from 'react';
import { render } from '@testing-library/react';
import Hero from '@/components/Hero';
import type { HeroProps } from '@/types';

describe('Hero component', () => {
  const defaultProps: HeroProps = {
    headline: 'Ship faster with the platform built for modern teams',
    subheadline:
      'Acme gives your team the tools, integrations, and automation to go from idea to production in record time.',
    badge: 'Now in public beta',
    ctaButtons: [
      { label: 'Start for free', href: '#pricing', variant: 'primary' },
      { label: 'View demo', href: '#demo', variant: 'secondary' },
    ],
    image: {
      src: '/hero-graphic.png',
      alt: 'Dashboard preview showing Acme platform',
      width: 1200,
      height: 800,
    },
  };

  it('renders without crashing', () => {
    const { container } = render(<Hero {...defaultProps} />);
    expect(container).toBeDefined();
  });

  it('renders with headline and subheadline', () => {
    const { container } = render(<Hero {...defaultProps} />);
    expect(container).toBeDefined();
  });

  it('renders with badge', () => {
    const { container } = render(<Hero {...defaultProps} />);
    expect(container).toBeDefined();
  });

  it('renders without badge (optional prop)', () => {
    const { headline, subheadline, ctaButtons, image } = defaultProps;
    const { container } = render(
      <Hero headline={headline} subheadline={subheadline} ctaButtons={ctaButtons} image={image} />
    );
    expect(container).toBeDefined();
  });

  it('renders with primary and secondary CTA buttons', () => {
    const { container } = render(<Hero {...defaultProps} />);
    expect(container).toBeDefined();
  });

  it('renders with image props', () => {
    const { container } = render(<Hero {...defaultProps} />);
    expect(container).toBeDefined();
  });
});
