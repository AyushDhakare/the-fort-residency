/**
 * Footer Component
 * Site-wide footer with links, contact info, and social media
 */

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { Logo } from "@/components/ui/Logo";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 py-16 text-gray-100 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-8 sm:gap-12 md:grid-cols-2 lg:grid-cols-4 md:mb-16">
          <div>
            <div className="mb-4">
              <Logo width={40} height={40} href="/" />
            </div>
            <p className="text-xs leading-relaxed text-gray-400 sm:text-sm">
              {siteConfig.businessInfo.description}
            </p>
          </div>

          {siteConfig.footerNavigation.map((section) => (
            <div key={section.title}>
              <h3 className="mb-4 text-base font-semibold sm:text-lg">
                {section.title}
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      target={
                        link.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        link.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="text-gray-400 transition-colors duration-300 hover:text-amber-500"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:hidden">
            <h3 className="mb-4 text-base font-semibold sm:text-lg">Contact</h3>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li className="flex items-center gap-2 text-gray-400">
                <Phone className="h-4 w-4 shrink-0 text-amber-500" />
                <a
                  href={`tel:${siteConfig.contactInfo.phoneRaw}`}
                  className="transition-colors hover:text-amber-500"
                >
                  {siteConfig.contactInfo.phone}
                </a>
                <span>|</span>
                <a
                  href={`tel:${siteConfig.contactInfo.alternatePhoneRaw}`}
                  className="transition-colors hover:text-amber-500"
                >
                  {siteConfig.contactInfo.alternatePhone}
                </a>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Mail className="h-4 w-4 shrink-0 text-amber-500" />
                {siteConfig.contactInfo.email ? (
                  <a
                    href={`mailto:${siteConfig.contactInfo.email}`}
                    className="transition-colors hover:text-amber-500"
                  >
                    {siteConfig.contactInfo.email}
                  </a>
                ) : (
                  <span className="text-gray-500">Email not available</span>
                )}
              </li>
              <li className="flex items-start gap-2 text-gray-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                <span>{siteConfig.contactInfo.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 sm:pt-12">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <p className="text-center text-xs text-gray-400 sm:text-left sm:text-sm">
              &copy; {currentYear} {siteConfig.businessInfo.name}. All rights
              reserved.
            </p>

            <div className="flex justify-center gap-4">
              <a
                href={siteConfig.socialMedia.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-gray-100 transition-colors duration-300 hover:bg-amber-600"
                aria-label="Instagram"
              >
                <FaInstagram className="h-5 w-5" />
              </a>
              <a
                href={siteConfig.socialMedia.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-gray-100 transition-colors duration-300 hover:bg-amber-600"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
