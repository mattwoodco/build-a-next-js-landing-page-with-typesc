import type { FeaturesProps } from "@/types";
import FeatureCard from "@/components/FeatureCard";

/**
 * Features section.
 * Renders a heading + subheading then a responsive grid of FeatureCard components.
 * Accepts 3–6 features.
 */
export default function Features({ headline, subheadline, features }: FeaturesProps) {
  return (
    <section id="features" className="bg-zinc-50 py-24 sm:py-32 dark:bg-zinc-900/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
            {headline}
          </h2>
          {subheadline && (
            <p className="mt-4 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              {subheadline}
            </p>
          )}
        </div>

        {/* Feature grid */}
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
