import Link from "next/link";
import type { ButtonProps } from "@/types";

const sizeClasses = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-8 py-3.5 text-base",
};

const variantClasses = {
  primary:
    "bg-indigo-600 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50",
  secondary:
    "border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800 disabled:opacity-50",
  ghost:
    "text-zinc-900 hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400 disabled:opacity-50",
};

/**
 * Shared button / CTA component.
 * Renders as <a> when `href` is provided, otherwise as <button>.
 * Variants: primary (filled), secondary (outlined), ghost (text-only).
 * Sizes: sm | md (default) | lg.
 */
export default function Button({
  label,
  href,
  onClick,
  variant,
  size = "md",
  disabled = false,
  external = false,
}: ButtonProps) {
  const className = `inline-flex items-center justify-center rounded-lg font-semibold transition-colors ${sizeClasses[size]} ${variantClasses[variant]}`;

  if (href) {
    return (
      <Link
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={className}
        aria-disabled={disabled}
        tabIndex={disabled ? -1 : undefined}
      >
        {label}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={className}
    >
      {label}
    </button>
  );
}
