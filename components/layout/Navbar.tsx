/**
 * Navigation Bar Component
 * Sticky header with mobile hamburger menu and navigation
 */

"use client";

import Link from "next/link";
import { useState, useCallback, type MouseEvent } from "react";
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
      // For hash links, only check the pathname part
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

  const scrollToContact = useCallback(
    (event?: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
      const section = document.getElementById("contact");
      if (!section) return;
      event?.preventDefault();
      section.scrollIntoView({ behavior: "smooth" });
      if (globalThis.location.hash !== "#contact") {
        globalThis.history.replaceState(null, "", "/#contact");
      }
    },
    [],
  );

  return (
    <nav
      className="sticky top-0 z-50 bg-white shadow-md"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Logo href="/" width={40} height={40} />

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.id ?? item.href}
                href={item.href}
                className={`transition-colors duration-300 font-medium hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 rounded px-2 py-1 ${
                  isActive(item.href)
                    ? "text-amber-600 font-semibold"
                    : "text-gray-700"
                }`}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button
              href="/#contact"
              variant="primary"
              size="md"
              onClick={scrollToContact}
            >
              Book Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <section
            id="mobile-menu"
            className="md:hidden pb-4 border-t border-gray-200"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-2 py-4">
              {siteConfig.navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className={`px-4 py-3 rounded-lg transition-all duration-300 font-medium hover:bg-amber-50 hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                    isActive(item.href)
                      ? "bg-amber-100 text-amber-600 font-semibold"
                      : "text-gray-700"
                  }`}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
              <Button
                href="/#contact"
                variant="primary"
                size="md"
                className="w-full mt-2"
                onClick={(event: MouseEvent<HTMLAnchorElement>) => {
                  closeMenu();
                  scrollToContact(event);
                }}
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
