/**
 * Reusable SectionHeading component
 * Used for consistent section titles and subtitles across the site
 */

interface SectionHeadingProps {
  readonly title: string;
  readonly subtitle: string;
  readonly centered?: boolean;
  readonly size?: "small" | "medium" | "large";
  readonly titleClassName?: string;
  readonly subtitleClassName?: string;
}

export function SectionHeading({
  title,
  subtitle,
  centered = true,
  size = "large",
  titleClassName,
  subtitleClassName,
}: SectionHeadingProps) {
  const sizeStyles = {
    small: {
      title: "text-3xl sm:text-4xl md:text-5xl",
      subtitle: "text-base sm:text-lg",
    },
    medium: {
      title: "text-4xl sm:text-5xl md:text-6xl",
      subtitle: "text-lg sm:text-xl",
    },
    large: {
      title: "text-5xl sm:text-6xl md:text-7xl",
      subtitle: "text-xl sm:text-2xl",
    },
  };

  const styles = sizeStyles[size];

  return (
    <div className={`mb-12 sm:mb-16 md:mb-20 ${centered ? "text-center" : ""}`}>
      <h2
        className={`${styles.title} font-bold ${titleClassName ?? "text-gray-900"} mb-4 sm:mb-6 animate-fade-in`}
      >
        {title}
      </h2>
      <p
        className={`${styles.subtitle} ${subtitleClassName ?? "text-gray-600"} max-w-2xl ${centered ? "mx-auto" : ""} leading-relaxed animate-fade-in animation-delay-2000`}
      >
        {subtitle}
      </p>
    </div>
  );
}
