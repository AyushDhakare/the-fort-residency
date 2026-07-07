/**
 * Facilities Section Component
 * Displays a grid of hostel facilities and amenities
 */

import {
  Wifi,
  Utensils,
  Sofa,
  Zap,
  Droplets,
  Shield,
  Users,
  Car,
  Tv,
} from "lucide-react";
import { SectionHeading, Card } from "@/components/ui";
import { siteConfig } from "@/lib/site";
const iconComponents: Record<string, React.ElementType> = {
  Wifi,
  Utensils,
  Sofa,
  Zap,
  Droplets,
  Shield,
  Users,
  Car,
  Tv,
};

export function FacilitiesSection() {
  return (
    <section
      id="facilities"
      className="py-32 relative overflow-hidden"
      style={{
        backgroundImage: "url('/images/background.jpeg')",
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Subtle background elements */}
      {/* Background overlay for stronger contrast */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        aria-hidden="true"
      ></div>
      <div className="absolute inset-0 opacity-30" aria-hidden="true">
        <div className="absolute top-0 right-0 w-96 h-96 bg-linear-to-br from-amber-200 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-linear-to-tr from-amber-100 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title="Welcome to The Fort Residency"
          subtitle="Your trusted partner for premium, affordable hostel since 2020"
          titleClassName="text-white"
          subtitleClassName="text-white/90"
        />
        

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-6">
          {siteConfig.facilities.map((facility) => {
            const IconComponent = iconComponents[facility.icon];
            return (
              <Card
                key={facility.title}
                className="group relative overflow-hidden focus-within:ring-2 focus-within:ring-amber-500"
                hover
              >
                {/* Gradient background */}
                <div
                  className={`absolute inset-0 bg-linear-to-br ${facility.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                  aria-hidden="true"
                ></div>

                {/* Icon */}
                {IconComponent && (
                  <IconComponent
                    className="w-14 h-14 sm:w-16 sm:h-16 text-amber-600 mb-4 sm:mb-6 relative z-10 group-hover:scale-110 transition-transform duration-300"
                    aria-hidden="true"
                  />
                )}

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 relative z-10 group-hover:text-amber-600 transition-colors">
                  {facility.title}
                </h3>

                {/* Description */}
                <p className="text-sm sm:text-base text-gray-600 relative z-10 group-hover:text-gray-700 transition-colors">
                  {facility.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
