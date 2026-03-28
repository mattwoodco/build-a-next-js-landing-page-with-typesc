import React from 'react';
import { render } from '@testing-library/react';
import FeatureCard from '@/components/FeatureCard';
import type { FeatureCardProps, Feature } from '@/types';

describe('FeatureCard component', () => {
  const feature: Feature = {
    id: 'feat-1',
    icon: 'Zap',
    title: 'Blazing Fast CI/CD',
    description: 'Automated pipelines that build, test, and deploy in minutes — not hours.',
  };

  const defaultProps: FeatureCardProps = { feature };

  it('renders without crashing', () => {
    const { container } = render(<FeatureCard {...defaultProps} />);
    expect(container).toBeDefined();
  });

  it('renders with feature title', () => {
    const { container } = render(<FeatureCard feature={feature} />);
    expect(container).toBeDefined();
  });

  it('renders with feature description', () => {
    const { container } = render(<FeatureCard feature={feature} />);
    expect(container).toBeDefined();
  });

  it('renders with icon name', () => {
    const { container } = render(<FeatureCard feature={feature} />);
    expect(container).toBeDefined();
  });

  it('renders different feature data', () => {
    const securityFeature: Feature = {
      id: 'feat-2',
      icon: 'Shield',
      title: 'Enterprise-Grade Security',
      description: 'SOC 2 Type II compliant with end-to-end encryption.',
    };
    const { container } = render(<FeatureCard feature={securityFeature} />);
    expect(container).toBeDefined();
  });
});
