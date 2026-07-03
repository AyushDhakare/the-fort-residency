/**
 * Call to Action (CTA) Section Component
 * Prominent section encouraging users to book or contact
 */

"use client";
import type { SyntheticEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui";
import { siteConfig } from "@/lib/site";
import { FaWhatsapp } from "react-icons/fa";

export function CTA() {
  const cta = siteConfig.cta;

  const openModal = (e?: SyntheticEvent) => {
    e?.preventDefault?.();
    globalThis.dispatchEvent(new CustomEvent("openContactModal"));
  };

  return (
    <section className="py-32 bg-gradient-to-r from-slate-950 via-amber-900 to-slate-950 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-10 right-10 w-96 h-96 bg-amber-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse"></div>
        <div
          className="absolute -bottom-10 left-10 w-96 h-96 bg-orange-600 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 mb-6 sm:mb-8 bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 rounded-full backdrop-blur-md">
          <span className="text-xs sm:text-sm font-semibold text-amber-200">
            🎉 Limited Time Offer
          </span>
        </div>

        {/* Title */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 sm:mb-8 leading-tight tracking-tight drop-shadow-2xl">
          {cta.primaryText}
        </h2>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl md:text-2xl text-amber-100 mb-12 max-w-2xl mx-auto leading-relaxed font-light drop-shadow-lg">
          {cta.description}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center items-center mb-8 sm:items-center">
          <Button
            onClick={openModal}
            variant="primary"
            size="lg"
            className="w-full sm:w-auto"
          >
            {cta.primaryCtaText}
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <Button
            href={siteConfig.socialMedia.whatsapp}
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto"
            external
          >
            <span className="inline-flex items-center gap-2">
              <FaWhatsapp className="w-5 h-5" aria-hidden="true" />
              {cta.secondaryCtaText}
            </span>
          </Button>
          <Button
            href={`tel:${siteConfig.contactInfo.phoneRaw}`}
            variant="outline"
            size="lg"
            className="w-full sm:w-auto"
          >
            Call Now
          </Button>
          <Button
            href={siteConfig.contactInfo.mapLink}
            external
            variant="outline"
            size="lg"
            className="w-full sm:w-auto"
          >
            Open Google Maps
          </Button>
        </div>

        {/* Trust badge */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-amber-100 text-xs sm:text-sm font-medium">
          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full bg-amber-500/40 border-2 border-white/20 flex items-center justify-center text-xs text-white">
              👤
            </div>
            <div className="w-8 h-8 rounded-full bg-amber-600/40 border-2 border-white/20 flex items-center justify-center text-xs text-white">
              👤
            </div>
            <div className="w-8 h-8 rounded-full bg-amber-700/40 border-2 border-white/20 flex items-center justify-center text-xs text-white">
              👤
            </div>
          </div>
          <span>
            {siteConfig.statistics.residents}+ Happy Residents Already Living
            Here
          </span>
        </div>
      </div>
    </section>
  );
}
