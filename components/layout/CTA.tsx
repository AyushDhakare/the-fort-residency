/**
 * Call to Action (CTA) Section Component
 * Prominent section encouraging users to book or contact
 */

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui";
import { siteConfig } from "@/lib/site";
import { FaWhatsapp } from "react-icons/fa";

export function CTA() {
  const cta = siteConfig.cta;

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-amber-900 to-slate-950 py-32">
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute right-10 top-10 h-96 w-96 rounded-full bg-amber-500/20 blur-3xl"></div>
        <div
          className="absolute bottom-[-2.5rem] left-10 h-96 w-96 rounded-full bg-orange-600/15 blur-3xl"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mb-6 inline-flex items-center justify-center rounded-full border border-amber-500/30 bg-gradient-to-r from-amber-500/20 to-orange-500/20 px-4 py-2 backdrop-blur-md sm:mb-8 sm:px-6 sm:py-3">
          <span className="text-xs font-semibold text-amber-200 sm:text-sm">
            🎉 Limited Time Offer
          </span>
        </div>

        <h2 className="mb-6 text-3xl font-black leading-tight tracking-tight text-white sm:mb-8 sm:text-4xl md:text-5xl lg:text-6xl">
          {cta.primaryText}
        </h2>

        <p className="mx-auto mb-12 max-w-2xl text-lg font-light leading-relaxed text-amber-100 sm:text-xl md:text-2xl">
          {cta.description}
        </p>

        <div className="mb-8 flex flex-col flex-wrap items-center justify-center gap-3 sm:flex-row sm:gap-4 sm:items-center">
          <Button href="/contact" variant="primary" size="lg" className="w-full sm:w-auto">
            {cta.primaryCtaText}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button
            href={siteConfig.socialMedia.whatsapp}
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto"
            external
          >
            <span className="inline-flex items-center gap-2">
              <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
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

        <div className="flex flex-col items-center justify-center gap-2 text-xs font-medium text-amber-100 sm:flex-row sm:gap-4 sm:text-sm">
          <div className="flex -space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white/20 bg-amber-500/40 text-xs text-white">
              👤
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white/20 bg-amber-600/40 text-xs text-white">
              👤
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white/20 bg-amber-700/40 text-xs text-white">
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
