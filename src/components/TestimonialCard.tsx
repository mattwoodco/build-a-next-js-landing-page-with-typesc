import Image from "next/image";
import type { TestimonialCardProps } from "@/types";

/**
 * Individual testimonial card.
 * Displays star rating (if present), quote text, and author info
 * (avatar image, name, role, company).
 */
export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <figure className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      {/* Star rating */}
      {testimonial.rating && (
        <div className="flex gap-0.5" aria-label={`${testimonial.rating} out of 5 stars`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <svg
              key={i}
              className={`h-4 w-4 ${
                i < testimonial.rating!
                  ? "text-amber-400"
                  : "text-zinc-200 dark:text-zinc-700"
              }`}
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
      )}

      {/* Quote */}
      <blockquote className="mt-4 flex-1">
        <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </blockquote>

      {/* Author */}
      <figcaption className="mt-6 flex items-center gap-3">
        <div className="h-10 w-10 overflow-hidden rounded-full bg-indigo-100 dark:bg-indigo-900">
          <Image
            src={testimonial.author.avatar.src}
            alt={testimonial.author.avatar.alt}
            width={40}
            height={40}
            className="h-full w-full object-cover dark:invert"
          />
        </div>
        <div>
          <p className="text-sm font-semibold text-zinc-900 dark:text-white">
            {testimonial.author.name}
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {testimonial.author.role} · {testimonial.author.company}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}
