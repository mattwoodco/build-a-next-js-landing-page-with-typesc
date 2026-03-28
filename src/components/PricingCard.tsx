import Link from "next/link";
import type { PricingCardProps } from "@/types";

/**
 * Individual pricing tier card.
 * Displays tier name, price (switching between monthly/annual via billingCycle),
 * feature list with included/excluded indicators, and a CTA button.
 * highlighted=true renders with an elevated, accent-coloured style.
 */
export default function PricingCard({ tier, billingCycle }: PricingCardProps) {
  const isCustom = tier.price.period === "custom";
  const price = billingCycle === "annual" ? tier.price.annual : tier.price.monthly;
  const displayPrice = isCustom ? "Custom" : `$${price}`;

  return (
    <div
      className={`relative flex flex-col rounded-2xl border p-8 shadow-sm ${
        tier.highlighted
          ? "border-indigo-500 bg-indigo-600 text-white ring-2 ring-indigo-500"
          : "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
      }`}
    >
      {/* Badge */}
      {tier.badge && (
        <span
          className={`absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-xs font-semibold ${
            tier.highlighted
              ? "bg-white text-indigo-600"
              : "bg-indigo-600 text-white"
          }`}
        >
          {tier.badge}
        </span>
      )}

      {/* Tier name */}
      <h3
        className={`text-lg font-bold ${
          tier.highlighted ? "text-white" : "text-zinc-900 dark:text-white"
        }`}
      >
        {tier.name}
      </h3>

      {/* Description */}
      <p
        className={`mt-1 text-sm ${
          tier.highlighted ? "text-indigo-200" : "text-zinc-500 dark:text-zinc-400"
        }`}
      >
        {tier.description}
      </p>

      {/* Price */}
      <div className="mt-6 flex items-baseline gap-1">
        <span
          className={`text-5xl font-extrabold tracking-tight ${
            tier.highlighted ? "text-white" : "text-zinc-900 dark:text-white"
          }`}
        >
          {displayPrice}
        </span>
        {!isCustom && (
          <span
            className={`text-sm font-medium ${
              tier.highlighted ? "text-indigo-200" : "text-zinc-500 dark:text-zinc-400"
            }`}
          >
            {tier.price.period}
          </span>
        )}
      </div>
      {!isCustom && billingCycle === "annual" && (
        <p className={`mt-1 text-xs ${tier.highlighted ? "text-indigo-200" : "text-emerald-600 dark:text-emerald-400"}`}>
          Billed annually — save {Math.round((1 - tier.price.annual / tier.price.monthly) * 100)}%
        </p>
      )}

      {/* CTA */}
      <Link
        href={tier.cta.href}
        className={`mt-8 block w-full rounded-xl px-6 py-3 text-center text-sm font-semibold transition-colors ${
          tier.highlighted
            ? "bg-white text-indigo-600 hover:bg-indigo-50"
            : "bg-indigo-600 text-white hover:bg-indigo-500"
        }`}
      >
        {tier.cta.label}
      </Link>

      {/* Features */}
      <ul className="mt-8 space-y-3">
        {tier.features.map((item) => (
          <li key={item.text} className="flex items-start gap-3">
            {item.included ? (
              <svg
                className={`h-5 w-5 flex-shrink-0 ${
                  tier.highlighted ? "text-indigo-200" : "text-indigo-600 dark:text-indigo-400"
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            ) : (
              <svg
                className={`h-5 w-5 flex-shrink-0 ${
                  tier.highlighted ? "text-indigo-400" : "text-zinc-300 dark:text-zinc-600"
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            )}
            <span
              className={`text-sm ${
                item.included
                  ? tier.highlighted
                    ? "text-white"
                    : "text-zinc-700 dark:text-zinc-300"
                  : tier.highlighted
                  ? "text-indigo-300 line-through"
                  : "text-zinc-400 dark:text-zinc-600"
              }`}
            >
              {item.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
