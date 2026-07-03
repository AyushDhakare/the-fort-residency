import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { siteConfig } from "@/lib/site";
import { ContactModalController } from "@/components/contact";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  userScalable: true,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.urls.baseUrl),
  title: siteConfig.seo.defaultTitle,
  description: siteConfig.seo.defaultDescription,
  keywords: siteConfig.seo.defaultKeywords,
  authors: [{ name: siteConfig.businessInfo.name }],
  creator: siteConfig.businessInfo.name,
  publisher: siteConfig.businessInfo.name,
  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  alternates: {
    canonical: siteConfig.urls.baseUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.urls.baseUrl,
    siteName: siteConfig.businessInfo.name,
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.businessInfo.name} - Premium Hostel`,
        type: "image/jpeg",
      },
    ],
  },
  icons: {
    icon: "/images/logo.jpeg",
    shortcut: "/images/logo.jpeg",
    apple: "/images/logo.jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD Structured Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: siteConfig.businessInfo.name,
    description: siteConfig.businessInfo.description,
    url: siteConfig.urls.baseUrl,
    telephone: siteConfig.contactInfo.phone,
    email: siteConfig.contactInfo.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contactInfo.address,
      addressLocality: "Greater Noida",
      addressRegion: "Uttar Pradesh",
      postalCode: "210315",
      addressCountry: "IN",
    },
    areaServed: "Greater Noida",
    priceRange: "₹₹",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(siteConfig.statistics.rating),
      ratingCount: "200",
    },
    geo: {
    "@type": "GeoCoordinates",
      latitude: 28.4579963,
      longitude: 77.5061326,
    },
    sameAs: [siteConfig.socialMedia.instagram],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Favicon */}
        <link rel="icon" href="/images/logo.jpeg" type="image/jpeg" />
        <link rel="apple-touch-icon" href="/images/logo.jpeg" sizes="180x180" />

        {/* Preconnect to external resources */}
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />

        {/* JSON-LD Structured Data */}
        <Script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          strategy="beforeInteractive"
        />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <ContactModalController />
      </body>
    </html>
  );
}
