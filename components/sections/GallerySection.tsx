/**
 * Gallery Section Component
 * Client component for interactive gallery with lightbox modal
 */

"use client";

import Image from "next/image";
import { useState, useCallback, useEffect } from "react";
import { SectionHeading } from "@/components/ui";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function GallerySection() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrevious = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? siteConfig.gallery.length - 1 : prev - 1,
    );
  }, []);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) =>
      prev === siteConfig.gallery.length - 1 ? 0 : prev + 1,
    );
  }, []);

  // Handle keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      } else if (e.key === "ArrowLeft") {
        handlePrevious();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };

    globalThis.addEventListener("keydown", handleKeyDown);
    return () => globalThis.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handlePrevious, handleNext]);

  return (
    <section
      id="gallery"
        className="py-32 bg-linear-to-b from-white via-slate-50 to-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Hostel Spaces"
          subtitle="Experience the comfort and elegance of The Fort Residency"
        />

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {siteConfig.gallery.map((image, index) => (
            <button
              key={`${image.title}-${index}`}
              className="group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 text-left h-64 sm:h-72 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 transform hover:scale-105"
              onClick={() => {
                setCurrentIndex(index);
                setIsOpen(true);
              }}
              aria-label={`Open ${image.title} - ${image.category}`}
              tabIndex={0}
            >
              {/* Image */}
              <Image
                src={image.url}
                alt={image.alt}
                fill
                className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                loading="lazy"
              />

              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {image.title}
                </h3>
                <p className="text-sm sm:text-base text-amber-200">
                  {image.category}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Lightbox Modal */}
        {isOpen && (
          <dialog
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 w-full h-full"
            aria-modal="true"
            aria-labelledby="gallery-modal-title"
            open
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-60 p-2 sm:p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
              aria-label="Close gallery modal"
              tabIndex={0}
            >
              <X className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </button>

            {/* Modal Content */}
            <div className="flex items-center justify-center w-full h-full gap-4 sm:gap-6">
              {/* Previous Button */}
              <button
                onClick={handlePrevious}
                className="p-2 sm:p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
                aria-label="Previous image"
                tabIndex={0}
              >
                <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </button>

              {/* Image Container */}
              <div className="relative w-full max-w-2xl sm:max-w-4xl lg:max-w-5xl aspect-video">
                <Image
                  src={siteConfig.gallery[currentIndex].url}
                  alt={siteConfig.gallery[currentIndex].alt}
                  fill
                  className="w-full h-full object-cover rounded-2xl"
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 80vw, 70vw"
                  priority
                />

                {/* Image Info */}
                <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/90 to-transparent p-4 sm:p-6 rounded-b-2xl">
                  <h2
                    id="gallery-modal-title"
                    className="text-xl sm:text-2xl font-bold text-white"
                  >
                    {siteConfig.gallery[currentIndex].title}
                  </h2>
                  <p className="text-sm sm:text-base text-amber-200 mt-2">
                    {siteConfig.gallery[currentIndex].category}
                  </p>
                </div>

                {/* Image Counter */}
                <div className="absolute top-4 right-4 bg-black/50 px-3 sm:px-4 py-2 rounded-full">
                  <p className="text-white text-sm sm:text-base font-semibold">
                    {currentIndex + 1} / {siteConfig.gallery.length}
                  </p>
                </div>
              </div>

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="p-2 sm:p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
                aria-label="Next image"
                tabIndex={0}
              >
                <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </button>
            </div>

            {/* Keyboard hint */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center text-white/60 text-xs sm:text-sm">
              <p>Use arrow keys to navigate • Press ESC to close</p>
            </div>
          </dialog>
        )}
      </div>
    </section>
  );
}
