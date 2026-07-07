/**
 * Navigation Bar Component
 * Sticky header with mobile hamburger menu and navigation
 */

"use client";

import Link from "next/link";
import { useState, useCallback } from "react";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";
import { Button } from "@/components/ui";
import { Logo } from "@/components/ui/Logo";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = useCallback(
    (href: string) => {
      const path = href.split("#")[0] || "/";
      return pathname === path;
    },
    [pathname],
  );

  const toggleMenu = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <nav
      className="sticky top-0 z-50 bg-white shadow-md"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Logo href="/" width={40} height={40} />

          <div className="hidden gap-8 md:flex">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.id ?? item.href}
                href={item.href}
                className={`rounded px-2 py-1 font-medium transition-colors duration-300 hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                  isActive(item.href)
                    ? "font-semibold text-amber-600"
                    : "text-gray-700"
                }`}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:block">
            <Button href="/contact" variant="primary" size="md">
              Book Now
            </Button>
          </div>

          <button
            onClick={toggleMenu}
            className="rounded-lg p-2 transition-colors hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-amber-500 md:hidden"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isOpen && (
          <section
            id="mobile-menu"
            className="border-t border-gray-200 pb-4 md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-2 py-4">
              {siteConfig.navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className={`rounded-lg px-4 py-3 font-medium transition-all duration-300 hover:bg-amber-50 hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                    isActive(item.href)
                      ? "bg-amber-100 font-semibold text-amber-600"
                      : "text-gray-700"
                  }`}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
              <Button
                href="/contact"
                variant="primary"
                size="md"
                className="mt-2 w-full"
                onClick={closeMenu}
              >
                Enquire Now
              </Button>
            </div>
          </section>
        )}
      </div>
    </nav>
  );
}
