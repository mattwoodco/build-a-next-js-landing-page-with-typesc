import type { SectionWrapperProps } from "@/types";

/**
 * Layout wrapper for each page section.
 * Provides consistent horizontal padding, max-width centering, and
 * optional background colour override via Tailwind class.
 * Accepts an optional `id` prop for anchor navigation.
 */
export default function SectionWrapper({
  id,
  background,
  children,
}: SectionWrapperProps) {
  return (
    <section id={id} className={background ?? ""}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}
