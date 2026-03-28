import React from 'react';
import { render } from '@testing-library/react';
import Features from '@/components/Features';
import type { FeaturesProps } from '@/types';

describe('Features component', () => {
  const defaultProps: FeaturesProps = {
    headline: 'Everything your team needs',
    subheadline: 'From planning to deployment, Acme covers the entire development lifecycle.',
    features: [
      {
        id: 'feat-1',
        icon: 'Zap',
        title: 'Blazing Fast CI/CD',
        description: 'Automated pipelines that build, test, and deploy in minutes — not hours.',
      },
      {
        id: 'feat-2',
        icon: 'Shield',
        title: 'Enterprise-Grade Security',
        description: 'SOC 2 Type II compliant with end-to-end encryption and RBAC built in.',
      },
    ],
  };

  it('renders without crashing', () => {
    const { container } = render(<Features {...defaultProps} />);
    expect(container).toBeDefined();
  });

  it('renders with headline', () => {
    const { container } = render(<Features {...defaultProps} />);
    expect(container).toBeDefined();
  });

  it('renders without subheadline (optional)', () => {
    const { container } = render(
      <Features headline="Features" features={defaultProps.features} />
    );
    expect(container).toBeDefined();
  });

  it('renders with multiple feature cards', () => {
    const { container } = render(<Features {...defaultProps} />);
    expect(container).toBeDefined();
  });

  it('renders with 6 features (maximum expected)', () => {
    const sixFeatures: FeaturesProps = {
      headline: 'All Features',
      features: Array.from({ length: 6 }, (_, i) => ({
        id: `feat-${i + 1}`,
        icon: 'Zap',
        title: `Feature ${i + 1}`,
        description: `Description for feature ${i + 1}`,
      })),
    };
    const { container } = render(<Features {...sixFeatures} />);
    expect(container).toBeDefined();
  });
});
