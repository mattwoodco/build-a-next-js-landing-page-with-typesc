import React from 'react';
import { render } from '@testing-library/react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import type { SectionWrapperProps } from '@/types';

describe('SectionWrapper component', () => {
  const defaultProps: SectionWrapperProps = {
    children: <div>Section content</div>,
  };

  it('renders without crashing with children', () => {
    const { container } = render(<SectionWrapper {...defaultProps} />);
    expect(container).toBeDefined();
  });

  it('renders with id prop for anchor navigation', () => {
    const { container } = render(
      <SectionWrapper id="features">
        <p>Features</p>
      </SectionWrapper>
    );
    expect(container).toBeDefined();
  });

  it('renders with background prop', () => {
    const { container } = render(
      <SectionWrapper background="bg-gray-50">
        <p>Content</p>
      </SectionWrapper>
    );
    expect(container).toBeDefined();
  });

  it('renders with all optional props', () => {
    const { container } = render(
      <SectionWrapper id="pricing" background="bg-indigo-900">
        <span>Pricing content</span>
      </SectionWrapper>
    );
    expect(container).toBeDefined();
  });
});
