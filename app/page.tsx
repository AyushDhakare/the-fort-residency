import { Metadata } from "next";
import { Navbar, Hero, Footer, CTA } from "@/components/layout";
import { SectionHeading, Card, Button } from "@/components/ui";
import {
  FacilitiesSection,
  GallerySection,
  WhyChooseUsSection,
  TestimonialsSection,
} from "@/components/sections";
import { siteConfig } from "@/lib/site";
import { MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: siteConfig.seo.defaultTitle,
  description: siteConfig.seo.defaultDescription,
  keywords: siteConfig.seo.defaultKeywords,
  openGraph: {
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    type: "website",
  },
};

const locationFeatures = [
  {
    title: "🏠 Comfortable Rooms",
    description:
      "Spacious, well-furnished rooms with modern amenities designed for maximum comfort and convenience.",
  },
  {
    title: "✨ Premium Services",
    description:
      "From 24/7 WiFi and hot water to nutritious meals and laundry, everything you need is included.",
  },
  {
    title: "🔒 Complete Safety",
    description:
      "Round-the-clock CCTV surveillance, trained security personnel, and strict access control for your safety.",
  },
];

export default function Home() {
  return (
    <>
      {/* Skip to main content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-50 focus:p-4 focus:bg-amber-600 focus:text-white focus:rounded"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        {/* Hero Section */}
        <Hero />

        {/* Introduction Section */}
        {/* <section className="py-20 sm:py-24 md:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Welcome to The Fort Residency"
              subtitle={`Your trusted partner for premium, affordable accommodation since ${siteConfig.businessInfo.foundedYear}`}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {locationFeatures.map((feature) => (
                <Card key={feature.title} hover variant="default">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section> */}

        {/* Rooms Section */}
        {/* <section id="rooms" className="py-20 sm:py-24 md:py-32 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Room Types"
              subtitle="Choose the room option that fits your study lifestyle"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              <Card hover>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Double Sharing
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Spacious double sharing rooms with comfortable beds, study desks, and shared amenities.
                </p>
              </Card>
              <Card hover>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Triple Sharing
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Affordable triple sharing rooms designed for groups of friends and students.
                </p>
              </Card>
            </div>
          </div>
        </section> */}

        {/* Facilities Section */}
        <FacilitiesSection />

        {/* Gallery Section */}
        <GallerySection />

        {/* Why Choose Us */}
        {/* <WhyChooseUsSection /> */}

        {/* Testimonials */}
        <TestimonialsSection />

        {/* Location Section */}
        <section id="location" className="py-20 sm:py-24 md:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Our Prime Location"
              subtitle="Centrally located near major educational and commercial hubs"
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
              {/* Google Maps Embed */}
              <div className="relative h-64 sm:h-96 bg-gray-200 rounded-2xl overflow-hidden shadow-lg">
                <iframe
                  src={siteConfig.contactInfo.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  title="The Fort Residency Location on Google Maps"
                  className="w-full h-full"
                />
              </div>

              {/* Location Details */}
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                  Located in the Heart of Greater Noida
                </h3>

                <div className="space-y-6 sm:space-y-8 mb-8">
                  <div className="flex gap-4">
                    <MapPin className="w-6 h-6 text-amber-600 shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-gray-900">
                        {siteConfig.contactInfo.address}
                      </p>
                      <p className="text-gray-600 text-sm">India</p>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-6">
                    <p className="font-semibold text-gray-900 mb-3">
                      Nearby Major Institutions
                    </p>
                    <ul className="space-y-2 text-gray-600 text-sm sm:text-base">
                      {siteConfig.nearbyPlaces.map((place) => (
                        <li key={place}>• {place}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Button
                  href={siteConfig.contactInfo.mapLink}
                  external
                  variant="primary"
                >
                  Get Directions
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section id="contact">
          <CTA />
        </section>
      </main>
      <Footer />
    </>
  );
}
