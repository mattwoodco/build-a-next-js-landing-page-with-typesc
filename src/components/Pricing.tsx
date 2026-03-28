"use client";

import { useState } from "react";
import type { BillingCycle, PricingProps } from "@/types";
import PricingCard from "@/components/PricingCard";

/**
 * Pricing section.
 * Contains a monthly/annual billing toggle (client-side state),
 * a headline + subheadline, and a row of PricingCard components.
 */
export default function Pricing({ headline, subheadline, tiers }: PricingProps) {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");

  return (
    <section id="pricing" className="bg-white py-24 sm:py-32 dark:bg-zinc-950">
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

        {/* Billing toggle */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <span
            className={`text-sm font-medium ${
              billingCycle === "monthly"
                ? "text-zinc-900 dark:text-white"
                : "text-zinc-500 dark:text-zinc-400"
            }`}
          >
            Monthly
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={billingCycle === "annual"}
            onClick={() =>
              setBillingCycle((c) => (c === "monthly" ? "annual" : "monthly"))
            }
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
              billingCycle === "annual" ? "bg-indigo-600" : "bg-zinc-300 dark:bg-zinc-600"
            }`}
          >
            <span className="sr-only">Toggle billing cycle</span>
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${
                billingCycle === "annual" ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
          <span
            className={`flex items-center gap-2 text-sm font-medium ${
              billingCycle === "annual"
                ? "text-zinc-900 dark:text-white"
                : "text-zinc-500 dark:text-zinc-400"
            }`}
          >
            Annual
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
              Save 20%
            </span>
          </span>
        </div>

        {/* Pricing cards */}
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {tiers.map((tier) => (
            <PricingCard key={tier.id} tier={tier} billingCycle={billingCycle} />
          ))}
        </div>
      </div>
    </section>
  );
}
