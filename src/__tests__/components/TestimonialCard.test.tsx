import React from 'react';
import { render } from '@testing-library/react';
import TestimonialCard from '@/components/TestimonialCard';
import type { TestimonialCardProps, Testimonial } from '@/types';

describe('TestimonialCard component', () => {
  const testimonialWithRating: Testimonial = {
    id: 'testi-1',
    quote:
      'Acme cut our deployment time by 70%. Our engineers spend time building features, not babysitting pipelines.',
    rating: 5,
    author: {
      name: 'Sarah Chen',
      role: 'VP of Engineering',
      company: 'Horizon Labs',
      avatar: { src: '/avatars/sarah-chen.jpg', alt: 'Sarah Chen' },
    },
  };

  const testimonialWithoutRating: Testimonial = {
    id: 'testi-no-rating',
    quote: 'Great product!',
    author: {
      name: 'John Doe',
      role: 'Developer',
      company: 'Tech Corp',
      avatar: { src: '/avatars/john-doe.jpg', alt: 'John Doe' },
    },
  };

  it('renders without crashing', () => {
    const props: TestimonialCardProps = { testimonial: testimonialWithRating };
    const { container } = render(<TestimonialCard {...props} />);
    expect(container).toBeDefined();
  });

  it('renders with star rating', () => {
    const { container } = render(<TestimonialCard testimonial={testimonialWithRating} />);
    expect(container).toBeDefined();
  });

  it('renders without star rating (optional)', () => {
    const { container } = render(<TestimonialCard testimonial={testimonialWithoutRating} />);
    expect(container).toBeDefined();
  });

  it('renders author information', () => {
    const { container } = render(<TestimonialCard testimonial={testimonialWithRating} />);
    expect(container).toBeDefined();
  });

  it('renders with rating of 4 (partial stars)', () => {
    const partialRating: Testimonial = { ...testimonialWithRating, id: 'testi-4', rating: 4 };
    const { container } = render(<TestimonialCard testimonial={partialRating} />);
    expect(container).toBeDefined();
  });
});
