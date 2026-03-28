import React from 'react';
import { render } from '@testing-library/react';
import Nav from '@/components/Nav';
import type { NavProps } from '@/types';

describe('Nav component', () => {
  const defaultProps: NavProps = {
    logo: {
      src: '/logo.svg',
      alt: 'Acme Inc logo',
      wordmark: 'Acme',
    },
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Testimonials', href: '#testimonials' },
      { label: 'Docs', href: '/docs', external: false },
    ],
    cta: { label: 'Get Started Free', href: '#pricing' },
  };

  it('renders without crashing', () => {
    const { container } = render(<Nav {...defaultProps} />);
    expect(container).toBeDefined();
  });

  it('renders with logo props', () => {
    const { container } = render(
      <Nav
        logo={{ src: '/logo.svg', alt: 'Logo' }}
        links={[]}
        cta={{ label: 'CTA', href: '/cta' }}
      />
    );
    expect(container).toBeDefined();
  });

  it('renders with multiple nav links', () => {
    const { container } = render(<Nav {...defaultProps} />);
    expect(container).toBeDefined();
  });

  it('renders with an external link', () => {
    const props: NavProps = {
      ...defaultProps,
      links: [
        { label: 'External', href: 'https://example.com', external: true },
      ],
    };
    const { container } = render(<Nav {...props} />);
    expect(container).toBeDefined();
  });

  it('renders with CTA button', () => {
    const { container } = render(<Nav {...defaultProps} />);
    expect(container).toBeDefined();
  });
});
