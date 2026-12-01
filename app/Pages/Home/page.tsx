
import type { Metadata } from "next";

import AboutSection from "@/app/components/AboutSection";
import CTASection from "@/app/components/CTASection";
import FAQSection from "@/app/components/FAQSection";
import GallerySection from "@/app/components/GallerySection";
import HeroSection from "@/app/components/HeroSection";
import OurExpertiseSection from "@/app/components/OurExpertiseSection";
import ProjectsSection from "@/app/components/ProjectsSection";
import ServicesSection from "@/app/components/ServicesSection";
import StatsSection from "@/app/components/StatsSection";
import TechnologySection from "@/app/components/TechnologySection";
import TestimonialsSection from "@/app/components/TestimonialsSection";
import TrustedPartnersSection from "@/app/components/TrustedPartnersSection";
import WhyChooseUsSection from "@/app/components/WhyChooseUsSection";

// New homepage components
import IndustriesWeServeSection from "@/app/components/IndustriesWeServeSection";
import AquacultureSolutionsSection from "@/app/components/AquacultureSolutionsSection";
import FeaturedCaseStudiesSection from "@/app/components/FeaturedCaseStudiesSection";
import QualityStandardsSection from "@/app/components/QualityStandardsSection";
import OurProjectProcessSection from "@/app/components/OurProjectProcessSection";
import KnowledgeHubSection from "@/app/components/KnowledgeHubSection";

export const metadata: Metadata = {
  title:
    "ARK AQUATECH | Biofloc, RAS & Aquaculture Engineering Solutions India",

  description:
    "ARK AQUATECH provides Biofloc fish farming systems, RAS aquaculture design, shrimp farming infrastructure, industrial RO plants, water treatment and smart aquaculture engineering solutions across India.",

  keywords: [
    "ARK AQUATECH",
    "Aquaculture Engineering Company India",
    "Aquaculture Solutions India",
    "Biofloc Fish Farming",
    "Biofloc Tank Setup",
    "Biofloc Fish Farming Systems",
    "RAS System Design",
    "RAS Aquaculture Systems India",
    "Recirculating Aquaculture System",
    "Commercial Fish Farming Solutions",
    "Shrimp Farming Setup",
    "Aquaculture Hatchery Design",
    "Industrial RO Plant",
    "Industrial Water Treatment Solutions",
    "Smart Aquaculture Technology",
    "IoT Aquaculture Automation",
    "Fish Farming Equipment",
    "Aquaculture Projects India",
    "Fish Farming Andhra Pradesh",
    "Aquaculture Solutions Telangana",
  ],

  alternates: {
    canonical: "https://www.arkaquatech.com/",
  },

  openGraph: {
    title:
      "ARK AQUATECH | Smart Aquaculture & Biofloc Engineering Solutions",
    description:
      "Explore Biofloc fish farming, RAS aquaculture systems, shrimp farming infrastructure, industrial water treatment and smart aquaculture engineering solutions.",
    url: "https://www.arkaquatech.com/",
    siteName: "ARK AQUATECH",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ARK AQUATECH Aquaculture Engineering Solutions",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "ARK AQUATECH | Aquaculture Engineering Solutions",
    description:
      "Biofloc, RAS aquaculture, shrimp farming and industrial water treatment solutions across India.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.arkaquatech.com/#organization",
      name: "ARK AQUATECH",
      url: "https://www.arkaquatech.com/",
      description:
        "ARK AQUATECH provides aquaculture engineering, Biofloc fish farming, RAS systems, shrimp farming infrastructure and industrial water treatment solutions.",
      logo: {
        "@type": "ImageObject",
        url: "https://www.arkaquatech.com/og-image.jpg",
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://www.arkaquatech.com/#website",
      url: "https://www.arkaquatech.com/",
      name: "ARK AQUATECH",
      publisher: {
        "@id": "https://www.arkaquatech.com/#organization",
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": "https://www.arkaquatech.com/#webpage",
      url: "https://www.arkaquatech.com/",
      name: "ARK AQUATECH | Aquaculture Engineering Solutions India",
      isPartOf: {
        "@id": "https://www.arkaquatech.com/#website",
      },
      about: {
        "@id": "https://www.arkaquatech.com/#organization",
      },
      inLanguage: "en-IN",
    },
  ],
};

export default function HomePage() {
  return (
    <main className="relative overflow-hidden bg-[#03131d]">

      {/* Organization and Website SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* 01 - Hero */}
      <HeroSection />

      {/* 02 - About */}
      <AboutSection />

      {/* 03 - Trusted Partners */}
      <TrustedPartnersSection />

      {/* 04 - Industries We Serve */}
      {/* <IndustriesWeServeSection /> */}

      {/* 05 - Main Services */}
      <ServicesSection />

      {/* 06 - Aquaculture Solutions */}
      {/* <AquacultureSolutionsSection /> */}

      {/* 07 - Gallery */}
      <GallerySection />

      {/* 08 - Projects */}
      <ProjectsSection />

      {/* 09 - Featured Project Case Studies */}
      {/* <FeaturedCaseStudiesSection /> */}

      {/* 10 - Why Choose ARK AQUATECH */}
      <WhyChooseUsSection />

      {/* 11 - Technology */}
      <TechnologySection />

      {/* 12 - Our Expertise */}
      <OurExpertiseSection />

      {/* 13 - Project Execution Process */}
      {/* <OurProjectProcessSection /> */}

      {/* 14 - Quality & Engineering Standards */}
      <QualityStandardsSection />

      {/* 15 - Company Statistics */}
      <StatsSection />

      {/* 16 - Customer Testimonials */}
      <TestimonialsSection />

      {/* 17 - Aquaculture Knowledge Hub */}
      {/* <KnowledgeHubSection /> */}

      {/* 18 - Frequently Asked Questions */}
      <FAQSection />

      {/* 19 - Final Contact CTA */}
      <CTASection />

    </main>
  );
}
