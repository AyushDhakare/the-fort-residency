/**
 * Type definitions for The Fort Residency website
 */

/**
 * Contact information structure
 */
export interface ContactInfo {
  phone: string;
  phoneRaw: string;
  alternatePhone: string;
  alternatePhoneRaw: string;
  whatsapp: string;
  email: string;
  address: string;
  mapEmbedUrl: string;
  mapLink: string;
}

/**
 * Business information structure
 */
export interface BusinessInfo {
  name: string;
  shortName: string;
  tagline: string;
  foundedYear: number;
  description: string;
}

/**
 * Statistics structure
 */
export interface Statistics {
  residents: number;
  yearsOfExcellence: number;
  rating: number;
  satisfactionRate: number;
}

/**
 * Navigation item structure
 */
export interface NavigationItem {
  label: string;
  href: string;
  id?: string;
}

/**
 * Facility structure with icon name
 */
export interface Facility {
  icon: string;
  title: string;
  description: string;
  color: string;
}

/**
 * Gallery image structure
 */
export interface GalleryImage {
  url: string;
  alt: string;
  title: string;
  category: string;
  width?: number;
  height?: number;
}

/**
 * Testimonial structure
 */
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  college: string;
  content: string;
  rating: number;
  avatar?: string;
}

/**
 * Why choose item structure
 */
export interface WhyChooseItem {
  icon: string;
  title: string;
  description: string;
}

/**
 * CTA configuration structure
 */
export interface CTAConfig {
  primaryText: string;
  primaryCtaText: string;
  secondaryCtaText: string;
  description: string;
}

/**
 * Hero section configuration
 */
export interface HeroConfig {
  title: string;
  subtitle: string;
  ctaText: string;
  stats: Array<{
    value: string | number;
    label: string;
  }>;
}

/**
 * Footer link structure
 */
export interface FooterLink {
  label: string;
  href: string;
}

/**
 * Footer section structure
 */
export interface FooterSection {
  title: string;
  links: FooterLink[];
}

/**
 * SEO metadata structure
 */
export interface SEOMetadata {
  titleTemplate: string;
  defaultTitle: string;
  defaultDescription: string;
  defaultKeywords: string[];
  ogImage: string;
}

/**
 * Site configuration - root interface
 */
export interface SiteConfig {
  contactInfo: ContactInfo;
  businessInfo: BusinessInfo;
  statistics: Statistics;
  navigation: NavigationItem[];
  footerNavigation: FooterSection[];
  hero: HeroConfig;
  facilities: Facility[];
  testimonials: Testimonial[];
  whyChoose: WhyChooseItem[];
  cta: CTAConfig;
  gallery: GalleryImage[];
  nearbyPlaces: string[];
  seo: SEOMetadata;
  urls: Record<string, string>;
  socialMedia: Record<string, string>;
}
