/**
 * Logo Component
 * Displays The Fort Residency logo with proper optimization
 */

import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

interface LogoProps {
  readonly className?: string;
  readonly width?: number;
  readonly height?: number;
  readonly href?: string;
}

export function Logo({
  className = "",
  width = 56,
  height = 56,
  href = "/",
}: LogoProps) {
  const logo = (
    <div className={`flex items-center gap-3 ${className}`}>
      <img
        src="/images/logo.jpeg"
        alt={`${siteConfig.businessInfo.name} Logo`}
        width={64}
        height={64}
        className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-contain border-2 border-amber-500 bg-white"
      />
      <span className="hidden sm:inline font-bold text-gray-900">
        {siteConfig.businessInfo.shortName}
      </span>
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-amber-500 rounded-lg px-2 py-1 hover:text-amber-600 transition-colors"
        aria-label={`${siteConfig.businessInfo.name} - Home`}
      >
        {logo}
      </Link>
    );
  }

  return logo;
}
