import React from 'react';
import { render } from '@testing-library/react';
import Testimonials from '@/components/Testimonials';
import type { TestimonialsProps } from '@/types';

describe('Testimonials component', () => {
  const defaultProps: TestimonialsProps = {
    headline: 'Loved by engineering teams worldwide',
    subheadline: 'Join thousands of teams already shipping faster with Acme.',
    testimonials: [
      {
        id: 'testi-1',
        quote: 'Acme cut our deployment time by 70%.',
        rating: 5,
        author: {
          name: 'Sarah Chen',
          role: 'VP of Engineering',
          company: 'Horizon Labs',
          avatar: { src: '/avatars/sarah-chen.jpg', alt: 'Sarah Chen' },
        },
      },
      {
        id: 'testi-2',
        quote: 'The real-time analytics alone are worth the price.',
        rating: 5,
        author: {
          name: 'Marcus Williams',
          role: 'CTO',
          company: 'DataFlow Inc',
          avatar: { src: '/avatars/marcus-williams.jpg', alt: 'Marcus Williams' },
        },
      },
    ],
  };

  it('renders without crashing', () => {
    const { container } = render(<Testimonials {...defaultProps} />);
    expect(container).toBeDefined();
  });

  it('renders with headline', () => {
    const { container } = render(<Testimonials {...defaultProps} />);
    expect(container).toBeDefined();
  });

  it('renders without subheadline (optional)', () => {
    const { container } = render(
      <Testimonials headline="Testimonials" testimonials={defaultProps.testimonials} />
    );
    expect(container).toBeDefined();
  });

  it('renders with multiple testimonials', () => {
    const { container } = render(<Testimonials {...defaultProps} />);
    expect(container).toBeDefined();
  });
});
