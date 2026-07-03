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
    <footer className="bg-gray-900 text-gray-100 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-12 md:mb-16">
          {/* Brand Section */}
          <div>
            <div className="mb-4">
              <Logo width={40} height={40} href="/" />
            </div>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
              {siteConfig.businessInfo.description}
            </p>
          </div>

          {/* Footer Navigation Sections */}
          {siteConfig.footerNavigation.map((section) => (
            <div key={section.title}>
              <h3 className="text-base sm:text-lg font-semibold mb-4">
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
                      className="text-gray-400 hover:text-amber-500 transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Info - Responsive */}
          <div className="lg:hidden">
            <h3 className="text-base sm:text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li className="flex items-center gap-2 text-gray-400">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <a
                  href={`tel:${siteConfig.contactInfo.phoneRaw}`}
                  className="hover:text-amber-500 transition-colors"
                >
                  {siteConfig.contactInfo.phone}
                </a>
                <span>|</span>
                <a
                  href={`tel:${siteConfig.contactInfo.alternatePhoneRaw}`}
                  className="hover:text-amber-500 transition-colors"
                >
                  {siteConfig.contactInfo.alternatePhone}
                </a>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                {siteConfig.contactInfo.email ? (
                  <a
                    href={`mailto:${siteConfig.contactInfo.email}`}
                    className="hover:text-amber-500 transition-colors"
                  >
                    {siteConfig.contactInfo.email}
                  </a>
                ) : (
                  <span className="text-gray-500">Email not available</span>
                )}
              </li>
              <li className="flex items-start gap-2 text-gray-400">
                <MapPin className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                <span>{siteConfig.contactInfo.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8 sm:pt-12">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
            {/* Copyright */}
            <p className="text-xs sm:text-sm text-gray-400 text-center sm:text-left">
              &copy; {currentYear} {siteConfig.businessInfo.name}. All rights
              reserved.
            </p>

            {/* Social Media Links */}
            <div className="flex gap-4 justify-center">
              <a
                href={siteConfig.socialMedia.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors duration-300 text-gray-100"
                aria-label="Instagram"
              >
                <FaInstagram className="w-5 h-5" />
              </a>
              <a
                href={siteConfig.socialMedia.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors duration-300 text-gray-100"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
