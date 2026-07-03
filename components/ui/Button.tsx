/**
 * Reusable Button component
 * Primary and secondary variants for CTA elements
 */

import Link from "next/link";
import type { MouseEventHandler } from "react";

interface ButtonProps {
  readonly href?: string;
  readonly onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  readonly children: React.ReactNode;
  readonly variant?: "primary" | "secondary" | "outline";
  readonly size?: "sm" | "md" | "lg";
  readonly external?: boolean;
  readonly className?: string;
}

export function Button({
  href,
  onClick,
  children,
  variant = "primary",
  size = "md",
  external = false,
  className = "",
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500";

  const variantStyles = {
    primary:
      "bg-amber-500 text-white hover:bg-amber-600 active:scale-95 shadow-lg hover:shadow-xl",
    secondary:
      "bg-white text-amber-600 hover:bg-amber-50 border-2 border-amber-500 active:scale-95",
    outline:
      "bg-transparent text-amber-600 border-2 border-amber-500 hover:bg-amber-50 active:scale-95",
  };

  const sizeStyles = {
    sm: "px-4 sm:px-6 py-2 sm:py-2.5 text-sm sm:text-base",
    md: "px-6 sm:px-8 py-2.5 sm:py-3 text-base sm:text-lg",
    lg: "px-8 sm:px-10 py-3 sm:py-4 text-lg sm:text-xl",
  };

  const buttonClass = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <Link
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={buttonClass}
        onClick={onClick}
      >
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={buttonClass}>
      {children}
    </button>
  );
}
