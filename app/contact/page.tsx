import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { Navbar, Footer } from "@/components/layout";
import { ContactForm } from "@/components/contact";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: `Contact Us - ${siteConfig.businessInfo.name}`,
  description: `Get in touch with ${siteConfig.businessInfo.name} for room availability, visits, and hostel enquiries.`,
};

const contactHighlights = [
  {
    label: "Call us",
    value: siteConfig.contactInfo.phone,
    href: `tel:${siteConfig.contactInfo.phoneRaw}`,
    icon: Phone,
  },
  {
    label: "WhatsApp",
    value: siteConfig.contactInfo.whatsapp,
    href: `https://wa.me/${siteConfig.contactInfo.whatsapp}`,
    icon: MessageCircle,
  },
  {
    label: "Visit us",
    value: siteConfig.contactInfo.address,
    href: siteConfig.contactInfo.mapLink,
    icon: MapPin,
  },
  {
    label: "Email",
    value: siteConfig.contactInfo.email || "Available on request",
    href: siteConfig.contactInfo.email ? `mailto:${siteConfig.contactInfo.email}` : "#",
    icon: Mail,
  },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="bg-gradient-to-br from-slate-50 via-white to-amber-50">
        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr]">
              <div className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-2xl sm:p-10">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
                  Contact us
                </p>
                <h1 className="mb-5 text-3xl font-black leading-tight sm:text-4xl">
                  Reserve a room or schedule a visit at The Fort Residency.
                </h1>
                <p className="mb-8 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  We make hostel booking simple with quick support for room availability, visit requests, and stay-related questions.
                </p>

                <div className="space-y-4">
                  {contactHighlights.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-amber-400/50 hover:bg-white/10"
                      >
                        <div className="mt-0.5 rounded-xl bg-amber-500/15 p-2 text-amber-400">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                            {item.label}
                          </p>
                          <p className="mt-1 text-sm text-slate-100 sm:text-base">
                            {item.value}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-[2rem] border border-amber-200 bg-white p-6 shadow-xl sm:p-8">
                <div className="mb-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-600">
                    Enquiry form
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                    Tell us what you need
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    Share your preferred room type, visit date, and any questions. We’ll get back to you shortly.
                  </p>
                </div>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 pb-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl">
            <div className="grid gap-0 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="bg-slate-950 p-8 text-white sm:p-10">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
                  Location
                </p>
                <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                  Located near Knowledge Park Metro Station
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  {siteConfig.contactInfo.address}
                </p>
                <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                  <p className="font-semibold text-white">Travel tip</p>
                  <p className="mt-1">The hostel is easy to reach from colleges, metro, and major bus routes across Greater Noida.</p>
                </div>
              </div>
              <div className="h-72 sm:h-96">
                <iframe
                  src={siteConfig.contactInfo.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  title="Map location for The Fort Residency"
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
