import React from 'react';
import { render } from '@testing-library/react';
import Badge from '@/components/ui/Badge';
import type { BadgeProps } from '@/types';

describe('Badge component', () => {
  const defaultProps: BadgeProps = {
    text: 'Now in public beta',
  };

  it('renders without crashing', () => {
    const { container } = render(<Badge {...defaultProps} />);
    expect(container).toBeDefined();
  });

  it('renders with default variant', () => {
    const { container } = render(<Badge text="Default badge" variant="default" />);
    expect(container).toBeDefined();
  });

  it('renders with highlight variant', () => {
    const { container } = render(<Badge text="Most Popular" variant="highlight" />);
    expect(container).toBeDefined();
  });

  it('renders without variant (optional)', () => {
    const { container } = render(<Badge text="No variant" />);
    expect(container).toBeDefined();
  });
});
