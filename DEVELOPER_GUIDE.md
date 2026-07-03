# Developer Guide - Refactored Project Structure

## Quick Start for Developers

### Understanding the New Architecture

This project uses a **configuration-driven, component-based architecture** for maximum maintainability and scalability.

## 1. Configuration System

### `lib/site.ts` - Single Source of Truth

All content and configuration is centralized in one file:

```typescript
import { siteConfig } from "@/lib/site";

// Access any configuration
siteConfig.businessInfo.name; // "Shree Shyam hostels"
siteConfig.contactInfo.phone; // "+91 99999 99999"
siteConfig.facilities; // Array of 8 facilities
siteConfig.testimonials; // Array of 6 testimonials
siteConfig.seo.defaultTitle; // SEO title
siteConfig.socialMedia.whatsapp; // WhatsApp URL
```

### Configuration Structure

```typescript
{
  contactInfo: {},        // Phone, email, address, maps
  businessInfo: {},       // Company name, description
  statistics: {},         // Residents, rating, satisfaction
  navigation: [],         // Nav items for Navbar
  footerNavigation: [],   // Footer link sections
  hero: {},              // Hero section config
  facilities: [],        // 8 facilities with icons
  testimonials: [],      // 6 customer reviews
  whyChoose: [],         // 6 why choose items
  cta: {},               // Call-to-action config
  gallery: [],           // 6 gallery images
  nearbyPlaces: [],      // Nearby places list
  imageUrls: {},         // All image URLs
  seo: {},               // SEO metadata
  theme: {},             // Colors and spacing
  urls: {},              // Route URLs
  socialMedia: {},       // Social media links
}
```

## 2. Component Organization

### Folder Structure

```
components/
├── ui/                  # Reusable, unstyled components
│   ├── Button.tsx      # Link or button element
│   ├── Card.tsx        # Card container
│   ├── SectionHeading.tsx  # Section title
│   └── index.ts        # Barrel export
│
├── layout/             # Page layout components
│   ├── Navbar.tsx      # Navigation header
│   ├── Hero.tsx        # Hero section
│   ├── CTA.tsx         # Call-to-action
│   ├── Footer.tsx      # Site footer
│   └── index.ts        # Barrel export
│
└── sections/           # Page section components
    ├── FacilitiesSection.tsx
    ├── TestimonialsSection.tsx
    ├── WhyChooseUsSection.tsx
    ├── GallerySection.tsx
    └── index.ts        # Barrel export
```

### Usage Patterns

#### UI Components

```typescript
import { Button, Card, SectionHeading } from "@/components/ui";

// SectionHeading
<SectionHeading
  title="Our Features"
  subtitle="Everything you need"
  size="large"
/>

// Button
<Button href="/contact" variant="primary" size="md">
  Learn More
</Button>

// Card
<Card hover variant="default">
  <h3>Title</h3>
  <p>Content</p>
</Card>
```

#### Layout Components

```typescript
import { Navbar, Hero, Footer, CTA } from "@/components/layout";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        {/* other sections */}
        <CTA />
      </main>
      <Footer />
    </>
  );
}
```

#### Section Components

```typescript
import {
  FacilitiesSection,
  TestimonialsSection,
  WhyChooseUsSection,
  GallerySection
} from "@/components/sections";

export default function Home() {
  return (
    <main>
      <FacilitiesSection />
      <GallerySection />
      <TestimonialsSection />
      <WhyChooseUsSection />
    </main>
  );
}
```

## 3. Type Safety

### Using TypeScript Types

```typescript
import type {
  SiteConfig,
  Facility,
  Testimonial,
  NavigationItem,
} from "@/types/site";

// Type-safe component props
interface MyComponentProps {
  readonly facility: Facility;
  readonly testimonials: Testimonial[];
  readonly navigation: NavigationItem[];
}

export function MyComponent({
  facility,
  testimonials,
  navigation
}: MyComponentProps) {
  return <div>{/* */}</div>;
}
```

## 4. Common Tasks

### Update Business Information

Edit `lib/site.ts`:

```typescript
export const businessInfo: BusinessInfo = {
  name: "Shree Shyam hostels", // Change company name
  tagline: "New tagline", // Change tagline
  email: "new@email.com", // Change email
  phone: "+91 ...", // Change phone
  // ... other fields
};
```

### Add a New Facility

Edit `lib/site.ts`:

```typescript
export const facilities: Facility[] = [
  // ... existing facilities
  {
    icon: "Heart", // Icon name from Lucide
    title: "Health & Wellness",
    description: "Gym and health services",
    color: "from-pink-500 to-red-500",
  },
];
```

### Add a New Testimonial

Edit `lib/site.ts`:

```typescript
export const testimonials: Testimonial[] = [
  // ... existing testimonials
  {
    id: "john-doe",
    name: "John Doe",
    role: "Software Engineer",
    college: "Tech University",
    content: "Amazing place to live!",
    rating: 5,
  },
];
```

### Update Footer Links

Edit `lib/site.ts`:

```typescript
export const footerNavigation: FooterSection[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "New Link", href: "/new-page" },
    ],
  },
  // ... other sections
];
```

### Modify Hero Section

Edit `lib/site.ts`:

```typescript
export const hero: HeroConfig = {
  title: "New Title",
  subtitle: "New Subtitle",
  ctaText: "New Button Text",
  ctaHref: "/new-path",
  stats: [
    { value: "1000+", label: "Happy Users" },
    // ... other stats
  ],
};
```

## 5. Adding New Components

### Create a New UI Component

File: `components/ui/Badge.tsx`

```typescript
interface BadgeProps {
  readonly children: React.ReactNode;
  readonly variant?: "primary" | "secondary";
  readonly className?: string;
}

export function Badge({
  children,
  variant = "primary",
  className = ""
}: BadgeProps) {
  const variants = {
    primary: "bg-amber-100 text-amber-800",
    secondary: "bg-gray-100 text-gray-800",
  };

  return (
    <span className={`px-3 py-1 rounded-full ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
```

Update `components/ui/index.ts`:

```typescript
export { Badge } from "./Badge";
```

### Create a New Section Component

File: `components/sections/PricingSection.tsx`

```typescript
import { SectionHeading, Card } from "@/components/ui";
import { siteConfig } from "@/lib/site";

export function PricingSection() {
  return (
    <section className="py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Pricing"
          subtitle="Affordable rates for quality living"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Pricing cards */}
        </div>
      </div>
    </section>
  );
}
```

Update `components/sections/index.ts`:

```typescript
export { PricingSection } from "./PricingSection";
```

## 6. Styling Guidelines

### Tailwind CSS Classes

**Responsive patterns** (mobile-first):

```jsx
// Base for mobile, then add sm:, md:, lg:, xl:
<div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
  Responsive Text
</div>

// Spacing
<section className="py-20 sm:py-24 md:py-32">

// Grid
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
```

**Hover states**:

```jsx
<button className="hover:bg-amber-600 transition-all duration-300 hover:scale-105">
  Hover me
</button>
```

**Gradients** (from our theme):

```jsx
<div className="bg-gradient-to-r from-amber-500 to-orange-500">
<div className="bg-gradient-to-br from-amber-50 to-white">
```

## 7. Performance Best Practices

### Server vs Client Components

**Server Components** (default):

```typescript
// ✅ Use for static content, metadata, fetching
export function StaticSection() {
  return <div>Content</div>;
}
```

**Client Components** (only when needed):

```typescript
"use client";

import { useState } from "react";

// ✅ Use for interactivity, hooks, event handlers
export function InteractiveSection() {
  const [isOpen, setIsOpen] = useState(false);
  return <div onClick={() => setIsOpen(!isOpen)}>Toggle</div>;
}
```

### Image Optimization

```typescript
import Image from "next/image";

// ✅ Always use Next.js Image component
<Image
  src={imageUrl}
  alt="Descriptive alt text"
  width={800}
  height={600}
  loading="lazy"
  sizes="(max-width: 768px) 100vw, 50vw"
/>
```

### Component Memoization

```typescript
"use client";

import { useCallback } from "react";

export function Component() {
  // ✅ Memoize handlers to prevent re-renders
  const handleClick = useCallback(() => {
    // handler code
  }, [dependencies]);

  return <button onClick={handleClick}>Click</button>;
}
```

## 8. Testing

### Component Testing Example

```typescript
import { render, screen } from "@testing-library/react";
import { Button } from "@/components/ui";

describe("Button Component", () => {
  it("renders with text", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText("Click me")).toBeInTheDocument();
  });

  it("navigates on click", () => {
    render(<Button href="/test">Link</Button>);
    expect(screen.getByRole("link")).toHaveAttribute("href", "/test");
  });
});
```

## 9. Deployment

### Build

```bash
npm run build
```

### Development

```bash
npm run dev
```

### Linting

```bash
npm run lint
```

## 10. Git Workflow

### Commit Message Format

```
type(scope): description

fix(facilities): update facility icons
feat(sections): add pricing section
docs(guide): update developer guide
refactor(components): simplify button logic
```

**Types**: feat, fix, docs, style, refactor, test, chore

**Scopes**: components, config, lib, types, app, etc.

## 11. Common Issues & Solutions

### "Cannot find module" error

→ Check import path matches file location  
→ Verify barrel exports in `index.ts`  
→ Make sure TypeScript config paths are set

### "Unused import" warning

→ Remove import if not used  
→ Or use underscored name: `import { x as _ }`

### Component not re-rendering

→ Add `useCallback` for handler functions  
→ Check dependencies in useEffect  
→ Verify state updates are immutable

### Styling not applied

→ Check specificity (Tailwind classes)  
→ Verify `!important` if needed  
→ Check className is spelled correctly

## 12. Resources

- **Next.js Docs**: https://nextjs.org/docs
- **React Docs**: https://react.dev
- **Tailwind Docs**: https://tailwindcss.com/docs
- **TypeScript Docs**: https://www.typescriptlang.org/docs/
- **Lucide Icons**: https://lucide.dev

## 13. Getting Help

1. Check the type definitions in `types/site.ts`
2. Review existing components for patterns
3. Read `REFACTORING_COMPLETE.md` for architecture overview
4. Check `lib/site.ts` for available configuration

---

**Happy coding! 🚀**
