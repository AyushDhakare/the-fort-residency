/**
 * Logo Component
 * Displays The Fort Residency logo with polished branding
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
  const iconSizeClass = width >= 64 ? "h-16 w-16 sm:h-20 sm:w-20" : "h-14 w-14 sm:h-16 sm:w-16";

  const logo = (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`relative flex ${iconSizeClass} shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-amber-500/40 bg-gradient-to-br from-amber-50 via-white to-amber-100 p-1 shadow-sm`}>
        <Image
          src="/images/logo.jpeg"
          alt={`${siteConfig.businessInfo.name} Logo`}
          width={width}
          height={height}
          priority
          className="h-full w-full rounded-[10px] object-contain"
        />
      </div>
      <div className="flex flex-col">
        <span className="text-base font-semibold tracking-tight text-gray-900 sm:text-lg">
          {siteConfig.businessInfo.shortName}
        </span>
        <span className="hidden text-xs font-medium text-amber-700 sm:block">
          Premium Boys Hostel
        </span>
      </div>
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="flex items-center gap-2 rounded-lg px-2 py-1 transition-colors hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500"
        aria-label={`${siteConfig.businessInfo.name} - Home`}
      >
        {logo}
      </Link>
    );
  }

  return logo;
}
