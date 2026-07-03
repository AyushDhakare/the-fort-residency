/**
 * Reusable Card component
 * For consistent card styling across facility, testimonial, and why choose cards
 */

interface CardProps {
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly hover?: boolean;
  readonly variant?: "default" | "elevated" | "outlined";
}

export function Card({
  children,
  className = "",
  hover = true,
  variant = "default",
}: CardProps) {
  const variantStyles = {
    default:
      "bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-lg border border-amber-100/50",
    elevated:
      "bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl border border-amber-100/50",
    outlined:
      "bg-transparent rounded-3xl p-6 sm:p-8 md:p-10 border-2 border-amber-200",
  };

  const hoverStyles = hover
    ? "hover:shadow-2xl hover:-translate-y-2 sm:hover:-translate-y-3 transition-all duration-500"
    : "";

  return (
    <div className={`${variantStyles[variant]} ${hoverStyles} ${className}`}>
      {children}
    </div>
  );
}
