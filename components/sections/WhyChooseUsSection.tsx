/**
 * Why Choose Us Section Component
 * Highlights key reasons to choose The Fort Residency
 */

import { CheckCircle } from "lucide-react";
import { SectionHeading, Card } from "@/components/ui";
import { siteConfig } from "@/lib/site";

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose"
      className="py-32 bg-gradient-to-b from-white via-slate-50 to-white relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div
        className="absolute bottom-0 right-0 w-96 h-96 bg-amber-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 pointer-events-none"
        aria-hidden="true"
      ></div>
      <div
        className="absolute top-40 left-0 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10 pointer-events-none"
        aria-hidden="true"
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title="Why Choose The Fort Residency?"
          subtitle="We provide more than just accommodation. We create a living experience."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {siteConfig.whyChoose.map((reason, index) => (
            <div
              key={reason.title}
              style={{
                animation: `slide-up 0.6s ease-out`,
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <Card className="group relative overflow-hidden h-full" hover>
                {/* Background accent */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-50/0 to-orange-50/0 group-hover:from-amber-50 group-hover:to-orange-50 transition-all duration-500"></div>

                {/* Top accent line */}
                <div className="absolute top-0 left-0 w-0 h-1 bg-gradient-to-r from-amber-500 to-orange-500 group-hover:w-full transition-all duration-500"></div>

                {/* Icon */}
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300 relative z-10">
                  {reason.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4 relative z-10 group-hover:text-amber-600 transition-colors">
                  {reason.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed relative z-10 group-hover:text-gray-700 transition-colors">
                  {reason.description}
                </p>

                {/* Check icon overlay */}
                <div className="absolute top-6 right-6 w-10 h-10 bg-amber-500/0 group-hover:bg-amber-500 rounded-full flex items-center justify-center transition-all duration-300">
                  <CheckCircle className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </Card>
            </div>
          ))}
        </div>

        {/* Featured Testimonial */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-3xl blur-2xl"></div>
          <Card
            variant="outlined"
            className="relative bg-gradient-to-br from-white via-amber-50 to-white rounded-3xl p-12 md:p-16 border-2 border-amber-200/50 shadow-2xl overflow-hidden"
          >
            {/* Decorative quote marks */}
            <div
              className="absolute top-6 left-6 text-8xl text-amber-200/30"
              aria-hidden="true"
            >
              &ldquo;
            </div>

            <div className="relative z-10 max-w-2xl">
              <p className="text-xl sm:text-2xl italic text-gray-800 mb-8">
                {siteConfig.testimonials[0]?.content}
              </p>
              <div>
                <p className="text-lg font-bold text-gray-900">
                  {siteConfig.testimonials[0]?.name}
                </p>
                <p className="text-amber-600 font-medium">
                  {siteConfig.testimonials[0]?.role}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
