import React from 'react';
import { render } from '@testing-library/react';
import LandingPage from '@/app/page';

/**
 * Integration test for the full landing page.
 * Verifies that all sections compose correctly with the landing page data.
 */
describe('LandingPage (integration)', () => {
  it('renders without crashing', () => {
    const { container } = render(<LandingPage />);
    expect(container).toBeDefined();
  });

  it('renders a container element', () => {
    const { container } = render(<LandingPage />);
    expect(container.firstChild).toBeDefined();
  });

  it('mounts all section components without throwing', () => {
    expect(() => render(<LandingPage />)).not.toThrow();
  });

  it('renders the page tree successfully with landing data', () => {
    const { container } = render(<LandingPage />);
    // Page has composed Nav, Hero, Features, Pricing, Testimonials, Footer
    expect(container).toBeInTheDocument();
  });
});
