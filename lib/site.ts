/**
 * Complete site configuration for The Fort Residency
 * Single source of truth for all content, URLs, and configurations
 */

import type {
  SiteConfig,
  ContactInfo,
  BusinessInfo,
  Statistics,
  NavigationItem,
  Facility,
  Testimonial,
  WhyChooseItem,
  GalleryImage,
  HeroConfig,
  CTAConfig,
  FooterSection,
  SEOMetadata,
} from "@/types/site";

// ============================================================================
// CONTACT INFORMATION
// ============================================================================

export const contactInfo: ContactInfo = {
  phone: "+91 8796092288",
  phoneRaw: "918796092288",
  alternatePhone: "+91 8368209741",
  alternatePhoneRaw: "918368209741",
  whatsapp: "918796092288",
  email: "",
  address:
    "Plot No. 035, Namoli, Greater Noida, Gautam Budh Nagar, Uttar Pradesh - 201308",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Plot+No.+035,+Namoli,+Greater+Noida,+Gautam+Budh+Nagar,+Uttar+Pradesh+201308&output=embed",
  mapLink: "https://maps.app.goo.gl/CfH82noZoZkscde28?g_st=iwb",
};

// ============================================================================
// BUSINESS INFORMATION
// ============================================================================

export const businessInfo: BusinessInfo = {
  name: "The Fort Residency",
  shortName: "The Fort Residency",
  tagline: "Boys Hostel Accommodation in Greater Noida",
  foundedYear: 2020,
  description:
    "Sikarwar Enterprises presents The Fort Residency, a premium boys hostel near Knowledge Park Metro Station, Greater Noida.",
};

// ============================================================================
// STATISTICS
// ============================================================================

export const statistics: Statistics = {
  residents: 200,
  yearsOfExcellence: 5,
  rating: 4.8,
  satisfactionRate: 98,
};

// ============================================================================
// NAVIGATION
// ============================================================================

export const navigation: NavigationItem[] = [
  { label: "Home", href: "/", id: "home" },
  { label: "Rooms", href: "/#rooms", id: "rooms" },
  { label: "Facilities", href: "/#facilities", id: "facilities" },
  { label: "Hostel Spaces", href: "/#gallery", id: "gallery" },
  { label: "Contact", href: "/#contact", id: "contact" },
  { label: "Book Now", href: "/#contact", id: "book-now" },
];

export const footerNavigation: FooterSection[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "Hostel Spaces", href: "/#gallery" },
      { label: "Location", href: "/#location" },
      { label: "Facilities", href: "/#facilities" },
    ],
  },
  {
    title: "Information",
    links: [
      { label: "Facilities", href: "/#facilities" },
      { label: "Testimonials", href: "/#testimonials" },
      { label: "Why Choose Us", href: "/#why-choose" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact Us", href: "/#contact" },
      {
        label: contactInfo.email ? "Support Email" : "Email Not Available",
        href: contactInfo.email ? `mailto:${contactInfo.email}` : "#",
      },
      { label: "WhatsApp Us", href: `https://wa.me/${contactInfo.whatsapp}` },
      { label: "Call Us", href: `tel:${contactInfo.phoneRaw}` },
    ],
  },
];

// ============================================================================
// HERO SECTION
// ============================================================================

export const hero: HeroConfig = {
  title: "The Fort Residency",
  subtitle:
    "Premium boys hostel accommodation near Knowledge Park Metro Station, Greater Noida",
  ctaText: "Book Now",
  stats: [
    { value: statistics.residents + "+", label: "Happy Residents" },
    { value: statistics.yearsOfExcellence, label: "Years of Excellence" },
    { value: statistics.rating, label: "Rating" },
    { value: statistics.satisfactionRate + "%", label: "Satisfaction" },
  ],
};

// ============================================================================
// FACILITIES
// ============================================================================

export const facilities: Facility[] = [
  {
    icon: "Wifi",
    title: "Wi-Fi",
    description: "High-speed internet across the hostel for study and leisure",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: "Zap",
    title: "AC Rooms",
    description: "Comfortable air-conditioned rooms for a restful stay",
    color: "from-sky-500 to-blue-500",
  },
  {
    icon: "Utensils",
    title: "Food",
    description: "Nutritious meals served daily with hygienic preparation",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: "Droplets",
    title: "Laundry",
    description: "Laundry services available to keep your clothes fresh",
    color: "from-teal-500 to-emerald-500",
  },
];

// ============================================================================
// TESTIMONIALS
// ============================================================================

export const testimonials: Testimonial[] = [
  {
    id: "priya-singh",
    name: "Priya Singh",
    role: "B.Tech Student",
    college: "GLBITM Greater Noida",
    content:
      "Living at The Fort Residency has been one of the best decisions I made. The rooms are spacious, internet is fast, and the meals are delicious!",
    rating: 5,
  },
  {
    id: "aman-kumar",
    name: "Aman Kumar",
    role: "BCA Student",
    college: "NIET Greater Noida",
    content:
      "Great location, affordable, and excellent management. The community here is supportive and friendly. Highly recommended!",
    rating: 5,
  },
  {
    id: "neha-patel",
    name: "Neha Patel",
    role: "MBA Student",
    college: "GLBITM Greater Noida",
    content:
      "Perfect blend of comfort and affordability. The facilities are top-notch and the security team is always vigilant.",
    rating: 4,
  },
  {
    id: "arjun-verma",
    name: "Arjun Verma",
    role: "Medical Student",
    college: "Sharda University",
    content:
      "Couldn't ask for a better place. The study environment is peaceful, and the support from the management is exceptional.",
    rating: 5,
  },
  {
    id: "sneha-gupta",
    name: "Sneha Gupta",
    role: "B.A Student",
    college: "KCC Institute",
    content:
      "Clean, safe, and well-located. I love the common areas where we can hang out with friends and study together.",
    rating: 5,
  },
  {
    id: "vikram-singh",
    name: "Vikram Singh",
    role: "BA LLB Student",
    college: "Lloyd Institute",
    content:
      "The facilities match the price perfectly. Great value for money with excellent customer service.",
    rating: 4,
  },
];

// ============================================================================
// WHY CHOOSE US
// ============================================================================

export const whyChoose: WhyChooseItem[] = [
  {
    icon: "💰",
    title: "Affordable Pricing",
    description:
      "Best value for money with transparent pricing and no hidden charges",
  },
  {
    icon: "📍",
    title: "Prime Location",
    description:
      "Centrally located near colleges, offices, and public transport",
  },
  {
    icon: "🔒",
    title: "Safety First",
    description:
      "24/7 security, CCTV surveillance, and trained security personnel",
  },
  {
    icon: "👥",
    title: "Community Living",
    description:
      "Meet like-minded people and build lifelong friendships in our community",
  },
  {
    icon: "⭐",
    title: "Expert Management",
    description: "Professional team dedicated to your comfort and well-being",
  },
  {
    icon: "✨",
    title: "Quality Maintenance",
    description: "Well-maintained facilities with regular cleaning and repairs",
  },
];

// ============================================================================
// CALL TO ACTION
// ============================================================================

export const cta: CTAConfig = {
  primaryText: "Ready to Experience Premium Living?",
  primaryCtaText: "Book Now",
  secondaryCtaText: "WhatsApp",
  description:
    "Join hundreds of happy residents at The Fort Residency. Secure your room today!",
};

// ============================================================================
// GALLERY IMAGES
// ============================================================================

export const gallery: GalleryImage[] = [
  {
    url: "/images/room-1.jpeg",
    alt: "Spacious double bedroom at The Fort Residency with comfortable bedding and modern furnishings",
    title: "Premium Room",
    category: "Rooms",
    width: 800,
    height: 600,
  },
  {
    url: "/images/exterior.jpeg",
    alt: "Exterior view of The Fort Residency showcasing the building facade and entrance",
    title: "Hostel Exterior",
    category: "Exterior",
    width: 800,
    height: 600,
  },
  {
    url: "/images/reception.jpeg",
    alt: "Welcoming reception area at The Fort Residency with friendly staff",
    title: "Reception Area",
    category: "Common Areas",
    width: 800,
    height: 600,
  },
  {
    url: "/images/room-3.jpeg",
    alt: "Triple-sharing room at The Fort Residency with multiple comfortable beds",
    title: "Triple Room",
    category: "Rooms",
    width: 800,
    height: 600,
  },
  {
    url: "/images/wahsroom.jpeg",
    alt: "Clean and modern washroom facilities at The Fort Residency",
    title: "Modern Washroom",
    category: "Facilities",
    width: 800,
    height: 600,
  },
  {
    url: "/images/room-2.jpeg",
    alt: "Well-lit living space at The Fort Residency with compact design",
    title: "Living Space",
    category: "Rooms",
    width: 800,
    height: 600,
  },
];

// ============================================================================
// NEARBY PLACES
// ============================================================================

export const nearbyPlaces: string[] = [
  "Knowledge Park II Metro Station – ~800 m",
  "Pari Chowk – ~1.2 km",
  "Galgotias College of Engineering & Technology – ~700 m",
  "Galgotias University – ~2.5 km",
  "NIET (Noida Institute of Engineering & Technology) – ~1.3 km",
  "GL Bajaj Institute of Technology & Management – ~1.8 km",
  "GNIOT (Greater Noida Institute of Technology) – ~2.2 km",
  "Sharda University – ~3 km",
  "Bennett University – ~10 km",
  "India Expo Mart – ~2 km",
];

// ============================================================================
// IMAGE URLS
// ============================================================================

// ============================================================================
// SEO METADATA
// ============================================================================

export const seo: SEOMetadata = {
  titleTemplate: "%s | The Fort Residency",
  defaultTitle:
    "The Fort Residency | Boys Hostel Accommodation in Greater Noida",
  defaultDescription:
    "The Fort Residency offers premium boys hostel accommodation near Knowledge Park Metro Station, Greater Noida.",
  defaultKeywords: [
    "hostel Greater Noida",
    "PG accommodation Greater Noida",
    "student housing",
    "professional living",
    "affordable rooms",
    "premium hostel",
    "Greater Noida accommodation",
  ],
  ogImage: "/images/room-1.jpeg",
};

// ============================================================================
// THEME CONFIGURATION
// ============================================================================

// ============================================================================
// URLs
// ============================================================================

export const urls = {
  baseUrl: "https://www.thefortresidency.com",
} as const;

// ============================================================================
// SOCIAL MEDIA
// ============================================================================

export const socialMedia = {
  whatsapp: `https://wa.me/${contactInfo.whatsapp.replace(/\D/g, "")}`,
  instagram: "https://www.instagram.com/thefortresidency",
} as const;

export const siteConfig: SiteConfig = {
  contactInfo,
  businessInfo,
  statistics,
  navigation,
  footerNavigation,
  hero,
  facilities,
  testimonials,
  whyChoose,
  cta,
  gallery,
  nearbyPlaces,
  seo,
  urls,
  socialMedia,
};

// Default export
export default siteConfig;
