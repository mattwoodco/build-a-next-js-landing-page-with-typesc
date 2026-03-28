import type { BadgeProps } from "@/types";

/**
 * Small pill/badge label.
 * Used for eyebrow text in Hero and "Most Popular" labels on PricingCard.
 * variant="highlight" renders with accent background.
 */
export default function Badge({ text, variant = "default" }: BadgeProps) {
  if (variant === "highlight") {
    return (
      <span className="inline-flex items-center rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white shadow-sm">
        {text}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
      <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
      {text}
    </span>
  );
}
