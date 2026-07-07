/**
 * Hero Section Component
 * Full-screen introduction with CTAs and statistics
 */

"use client";
import Image from "next/image";
import type { SyntheticEvent } from "react";
import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui";
import { siteConfig } from "@/lib/site";

export function Hero() {
  const hero = siteConfig.hero;

  const openModal = (e?: SyntheticEvent) => {
    e?.preventDefault?.();
    globalThis.dispatchEvent(new CustomEvent("openContactModal"));
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background Image */}
      <Image
        src="/images/room-1.jpeg"
        alt="Premium rooms at The Fort Residency"
        fill
        className="absolute inset-0 w-full h-full object-cover"
        priority
        quality={90}
      />

      {/* Dark Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/90" />

      {/* Animated accent elements */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-20 right-20 w-96 h-96 bg-amber-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse will-change-transform"></div>
        <div
          className="absolute -bottom-8 left-20 w-96 h-96 bg-amber-600 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse will-change-transform"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20 pb-20">
        {/* Badge */}
        <div className="inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 mb-6 sm:mb-12 bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 rounded-full backdrop-blur-md hover:border-amber-500/60 transition-all duration-300 group">
          <span className="text-xs sm:text-sm font-semibold text-amber-200 group-hover:text-amber-100 transition-colors">
            ✨ Welcome to Your New Home
          </span>
        </div>

        {/* Main title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-white mb-6 sm:mb-8 leading-tight tracking-tight drop-shadow-2xl">
          {hero.title}
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-amber-100 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-lg">
          {hero.subtitle}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-12 sm:mb-16">
          <Button
            onClick={openModal}
            variant="primary"
            size="lg"
            className="w-full sm:w-auto"
          >
            {hero.ctaText}
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
          </Button>
          {/* <Button
            href={siteConfig.socialMedia.whatsapp}
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto"
            external
          >
            <span className="inline-flex items-center gap-2">
              <FaWhatsapp className="w-5 h-5" aria-hidden="true" />
              {siteConfig.cta.secondaryCtaText}
            </span>
          </Button> */}
        </div>

        {/* Stats Grid */}
        <div className="mt-12 sm:mt-20 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 md:gap-8">
          {hero.stats.map((stat, index) => (
            <div
              key={`stat-${String(stat.label).toLowerCase().replace(/\s+/g, "-")}`}
              className="bg-white/5 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-amber-500/20 hover:border-amber-500/50 hover:bg-white/10 transition-all duration-300 group"
              style={{
                animation: `slide-up 0.6s ease-out`,
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <p className="text-2xl sm:text-3xl md:text-4xl font-black text-amber-300 mb-2 group-hover:text-amber-200 transition-colors">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm text-amber-100">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
