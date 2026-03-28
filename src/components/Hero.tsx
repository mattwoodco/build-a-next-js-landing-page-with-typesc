import Link from "next/link";
import Image from "next/image";
import type { HeroProps, HeroCtaButton } from "@/types";

function CtaButton({ btn }: { btn: HeroCtaButton }) {
  if (btn.variant === "primary") {
    return (
      <Link
        href={btn.href}
        className="w-full rounded-xl bg-indigo-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-500 hover:shadow-indigo-500/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:w-auto"
      >
        {btn.label}
      </Link>
    );
  }
  return (
    <Link
      href={btn.href}
      className="flex w-full items-center justify-center gap-2 text-sm font-semibold text-zinc-900 transition-colors hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400 sm:w-auto"
    >
      {btn.label}
      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </Link>
  );
}

/**
 * Hero section — first thing users see above the fold.
 * Contains headline, subheadline, CTA buttons, and a hero image/graphic.
 */
export default function Hero({ badge, headline, subheadline, ctaButtons, image }: HeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-white dark:bg-zinc-950">
      {/* Background gradient blobs */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
      >
        <div
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-indigo-300 to-purple-400 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-36 lg:px-8 lg:py-40">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          {badge && (
            <div className="mb-8 flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                {badge}
              </span>
            </div>
          )}

          {/* Headline */}
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-6xl lg:text-7xl dark:text-white">
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              {headline}
            </span>
          </h1>

          {/* Subheadline */}
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            {subheadline}
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            {ctaButtons.map((btn) => (
              <CtaButton key={btn.label} btn={btn} />
            ))}
          </div>

          {/* Social proof strip */}
          <p className="mt-12 text-sm text-zinc-500 dark:text-zinc-500">
            Trusted by{" "}
            <span className="font-semibold text-zinc-700 dark:text-zinc-300">
              2,000+
            </span>{" "}
            engineering teams worldwide
          </p>
        </div>

        {/* Hero image */}
        <div className="mt-16 flex justify-center">
          <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 shadow-2xl dark:border-zinc-800 dark:bg-zinc-900">
            {/* Fake browser chrome */}
            <div className="flex items-center gap-2 border-b border-zinc-200 bg-zinc-100 px-4 py-3 dark:border-zinc-700 dark:bg-zinc-800">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
              <span className="ml-4 flex-1 rounded-md bg-zinc-200 px-3 py-1 text-xs text-zinc-500 dark:bg-zinc-700 dark:text-zinc-400">
                app.velocity.dev/dashboard
              </span>
            </div>
            {/* Dashboard illustration */}
            <div className="relative grid grid-cols-3 gap-4 p-6">
              {/* Stats */}
              {[
                { label: "Deployments", value: "128", change: "+12%" },
                { label: "Avg Review Time", value: "4m", change: "-68%" },
                { label: "Test Coverage", value: "94%", change: "+8%" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800"
                >
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-2xl font-bold text-zinc-900 dark:text-white">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    {stat.change}
                  </p>
                </div>
              ))}
              {/* Activity chart placeholder */}
              <div className="col-span-2 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
                <p className="mb-3 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Deployment Activity
                </p>
                <div className="flex h-16 items-end gap-1">
                  {[30, 60, 45, 80, 55, 90, 70, 85, 65, 95, 75, 100].map(
                    (h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-sm bg-indigo-500 opacity-80"
                        style={{ height: `${h}%` }}
                      />
                    )
                  )}
                </div>
              </div>
              {/* Recent PRs */}
              <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800">
                <p className="mb-3 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Recent PRs
                </p>
                {["feat: add auth", "fix: null check", "refactor: hooks"].map(
                  (pr) => (
                    <div
                      key={pr}
                      className="mb-1.5 flex items-center gap-2 text-xs"
                    >
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      <span className="truncate text-zinc-700 dark:text-zinc-300">
                        {pr}
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>
            {/* Hidden but semantically present image */}
            <div className="sr-only">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
      >
        <div
          className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-purple-400 to-indigo-500 opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>
    </section>
  );
}
