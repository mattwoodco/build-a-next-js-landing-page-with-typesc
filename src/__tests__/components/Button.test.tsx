import React from 'react';
import { render } from '@testing-library/react';
import Button from '@/components/ui/Button';
import type { ButtonProps } from '@/types';

describe('Button component', () => {
  const defaultProps: ButtonProps = {
    label: 'Click me',
    variant: 'primary',
  };

  it('renders without crashing with primary variant', () => {
    const { container } = render(<Button {...defaultProps} />);
    expect(container).toBeDefined();
  });

  it('renders without crashing with secondary variant', () => {
    const { container } = render(<Button label="Secondary" variant="secondary" />);
    expect(container).toBeDefined();
  });

  it('renders without crashing with ghost variant', () => {
    const { container } = render(<Button label="Ghost" variant="ghost" />);
    expect(container).toBeDefined();
  });

  it('renders without crashing with href prop', () => {
    const { container } = render(
      <Button label="Link Button" variant="primary" href="/signup" />
    );
    expect(container).toBeDefined();
  });

  it('renders without crashing with all optional props', () => {
    const { container } = render(
      <Button
        label="Full Button"
        variant="primary"
        href="/go"
        size="lg"
        disabled={false}
        external={true}
      />
    );
    expect(container).toBeDefined();
  });

  it('accepts sm size prop', () => {
    const { container } = render(<Button label="Small" variant="ghost" size="sm" />);
    expect(container).toBeDefined();
  });

  it('accepts disabled prop', () => {
    const { container } = render(<Button label="Disabled" variant="primary" disabled={true} />);
    expect(container).toBeDefined();
  });

  it('accepts onClick prop', () => {
    const handleClick = jest.fn();
    const { container } = render(
      <Button label="Clickable" variant="primary" onClick={handleClick} />
    );
    expect(container).toBeDefined();
  });
});
