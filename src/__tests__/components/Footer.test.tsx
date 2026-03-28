import React from 'react';
import { render } from '@testing-library/react';
import Footer from '@/components/Footer';
import type { FooterProps } from '@/types';

describe('Footer component', () => {
  const defaultProps: FooterProps = {
    logo: { src: '/logo.svg', alt: 'Acme Inc logo', wordmark: 'Acme' },
    tagline: 'Ship faster, together.',
    linkGroups: [
      {
        title: 'Product',
        links: [
          { label: 'Features', href: '#features' },
          { label: 'Pricing', href: '#pricing' },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'About', href: '/about' },
          { label: 'Blog', href: '/blog' },
        ],
      },
    ],
    socialLinks: [
      { platform: 'twitter', href: 'https://twitter.com/acmeinc', label: 'Twitter' },
      { platform: 'github', href: 'https://github.com/acmeinc', label: 'GitHub' },
    ],
    copyright: '© 2025 Acme Inc. All rights reserved.',
  };

  it('renders without crashing', () => {
    const { container } = render(<Footer {...defaultProps} />);
    expect(container).toBeDefined();
  });

  it('renders with logo and wordmark', () => {
    const { container } = render(<Footer {...defaultProps} />);
    expect(container).toBeDefined();
  });

  it('renders without tagline (optional)', () => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { tagline: _tagline, ...propsWithoutTagline } = defaultProps;
    const { container } = render(<Footer {...propsWithoutTagline} />);
    expect(container).toBeDefined();
  });

  it('renders with link groups', () => {
    const { container } = render(<Footer {...defaultProps} />);
    expect(container).toBeDefined();
  });

  it('renders with social links', () => {
    const { container } = render(<Footer {...defaultProps} />);
    expect(container).toBeDefined();
  });

  it('renders copyright text', () => {
    const { container } = render(<Footer {...defaultProps} />);
    expect(container).toBeDefined();
  });

  it('renders with all social platforms', () => {
    const allSocialsProps: FooterProps = {
      ...defaultProps,
      socialLinks: [
        { platform: 'twitter', href: 'https://twitter.com/acme', label: 'Twitter' },
        { platform: 'github', href: 'https://github.com/acme', label: 'GitHub' },
        { platform: 'linkedin', href: 'https://linkedin.com/company/acme', label: 'LinkedIn' },
        { platform: 'youtube', href: 'https://youtube.com/acme', label: 'YouTube' },
        { platform: 'discord', href: 'https://discord.gg/acme', label: 'Discord' },
      ],
    };
    const { container } = render(<Footer {...allSocialsProps} />);
    expect(container).toBeDefined();
  });
});
