/**
 * Testimonials Section Component
 * Displays customer testimonials and reviews
 */

import { Star } from "lucide-react";
import { SectionHeading, Card } from "@/components/ui";
import { siteConfig } from "@/lib/site";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-32 bg-gradient-to-b from-white via-amber-50 to-white relative overflow-hidden"
    >
      {/* Decorative background */}
      <div
        className="absolute top-40 left-0 w-96 h-96 bg-amber-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 pointer-events-none"
        aria-hidden="true"
      ></div>
      <div
        className="absolute bottom-20 right-0 w-96 h-96 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 pointer-events-none"
        aria-hidden="true"
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title="What Our Residents Say"
          subtitle="Join hundreds of happy residents who call The Fort Residency their home"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteConfig.testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              style={{
                animation: `slide-up 0.6s ease-out`,
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <Card className="group relative overflow-hidden h-full" hover>
                {/* Background gradient accent */}
                <div
                  className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
                  aria-hidden="true"
                ></div>

                {/* Quote mark */}
                <div
                  className="text-6xl text-amber-200/40 leading-none mb-2"
                  aria-hidden="true"
                >
                  &ldquo;
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-6 relative z-10">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={`${testimonial.id}-star-${i}`}
                      className={`w-5 h-5 transition-all duration-300 ${
                        i < testimonial.rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-gray-200"
                      }`}
                      aria-hidden={i >= testimonial.rating}
                    />
                  ))}
                </div>

                {/* Content */}
                <p className="text-base sm:text-lg text-gray-700 mb-6 relative z-10 italic">
                  {testimonial.content}
                </p>

                {/* Author info */}
                <div className="relative z-10 border-t border-amber-100/50 pt-4">
                  <p className="font-semibold text-gray-900">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-amber-600">{testimonial.role}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {testimonial.college}
                  </p>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
