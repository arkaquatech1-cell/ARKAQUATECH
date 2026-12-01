
"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Building2,
  Mail,
  MapPin,
  Phone,
  Waves,
  CheckCircle2,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

/* =========================================================
   QUICK LINKS
========================================================= */

const quickLinks = [
  { title: "Home", href: "/" },
  { title: "About ARK AQUATECH", href: "/about" },
  { title: "Our Services", href: "/services" },
  { title: "Our Projects", href: "/projects" },
  { title: "Gallery", href: "/gallery" },
  { title: "Aquaculture Blogs", href: "/blogs" },
  { title: "Contact Us", href: "/contact" },
];

/* =========================================================
   AQUACULTURE SERVICES - SEO INTERNAL LINKS
========================================================= */

const serviceLinks = [
  {
    title: "RAS System Design & Installation",
    href: "/services/ras-system-design",
  },
  {
    title: "Biofloc Tank Setup",
    href: "/services/biofloc-tank-setup",
  },
  {
    title: "Industrial Water Treatment",
    href: "/services/industrial-water-treatment-solutions",
  },
  {
    title: "Advanced Aquaculture Systems",
    href: "/services/advanced-aquaculture-systems",
  },
  {
    title: "Shrimp Farming Solutions",
    href: "/services/shrimp-farming-setup",
  },
  {
    title: "Hatchery Design Solutions",
    href: "/services/hatchery-design-solutions",
  },
];

/* =========================================================
   EXPERTISE
========================================================= */

const expertise = [
  "Aquaculture Engineering & Infrastructure",
  "Commercial Fish Farming Solutions",
  "RAS System Planning & Filtration",
  "Biofloc Fish Farming Technology",
  "Industrial Water Treatment Systems",
  "Hatchery Design & Equipment",
  "Water Quality Management",
];

/* =========================================================
   SOCIAL LINKS
========================================================= */

const socials = [
  {
    icon: FaFacebookF,
    href: "https://www.facebook.com/ark.aquatech.5",
    label: "Facebook",
  },
  {
    icon: FaInstagram,
    href: "https://www.instagram.com/arkaquatech",
    label: "Instagram",
  },
  {
    icon: FaLinkedinIn,
    href: "https://www.linkedin.com/in/rajeshravuri/",
    label: "LinkedIn",
  },
  {
    icon: FaYoutube,
    href: "https://www.youtube.com/@Arkaquatech",
    label: "YouTube",
  },
];

/* =========================================================
   FOOTER COMPONENT
========================================================= */

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#086aa3] text-white">

      {/* BACKGROUND */}

      <div className="pointer-events-none absolute inset-0">

        <video
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-[0.08]"
        >
          <source src="/images/file.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-[#086aa3]/90" />

        <div className="absolute -left-40 top-0 h-[400px] w-[400px] rounded-full bg-[#0A6EBD]/20 blur-[140px]" />

        <div className="absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[#63C96A]/20 blur-[140px]" />

      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* MAIN FOOTER GRID */}

        <div className="grid gap-12 border-b border-white/10 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">

          {/* BRAND */}

          <div className="lg:col-span-4">

            <Link
              href="/"
              aria-label="ARK AQUATECH Home"
              className="inline-flex items-center gap-4"
            >

              <div className="relative h-[90px] w-[90px] shrink-0 overflow-hidden rounded-xl">

                <Image
                  src="/logo/logo1.png"
                  alt="ARK AQUATECH Aquaculture Engineering Logo"
                  fill
                  sizes="90px"
                  className="object-contain"
                />

              </div>

              <div>
                <h2 className="text-[23px] font-black tracking-[-0.03em]">
                  ARK AQUATECH
                </h2>

                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.28em] text-cyan-200">
                  Smart Aquaculture
                </p>
              </div>

            </Link>

            {/* SEO DESCRIPTION */}

            <p className="mt-6 max-w-[380px] text-[13px] leading-7 text-white/80">
              ARK AQUATECH provides aquaculture engineering and
              infrastructure solutions for modern fish and shrimp farming.
              Explore RAS system design, Biofloc fish farming, water
              treatment, filtration systems, hatchery planning and
              commercial aquaculture equipment for your project.
            </p>

            {/* SOCIAL MEDIA */}

            <div className="mt-7 flex gap-2.5">

              {socials.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-label={`ARK AQUATECH on ${item.label}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 text-white transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-cyan-400/10 hover:text-cyan-200"
                  >
                    <Icon size={15} />
                  </a>
                );
              })}

            </div>

          </div>

          {/* QUICK LINKS */}

          <div className="lg:col-span-2">

            <FooterHeading title="Quick Links" />

            <ul className="mt-6 space-y-3">

              {quickLinks.map((item) => (
                <li key={item.href}>

                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-[13px] text-white/80 transition-all duration-300 hover:translate-x-1 hover:text-cyan-200"
                  >
                    <ArrowUpRight className="h-3 w-3 text-cyan-300" />
                    {item.title}
                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* SERVICES */}

          <div className="lg:col-span-3">

            <FooterHeading title="Aquaculture Services" green />

            <ul className="mt-6 space-y-3">

              {serviceLinks.map((item) => (
                <li key={item.href}>

                  <Link
                    href={item.href}
                    className="group inline-flex items-start gap-2 text-[12px] leading-6 text-white/85 transition-all duration-300 hover:translate-x-1 hover:text-emerald-200"
                  >
                    <Waves className="mt-1 h-3.5 w-3.5 shrink-0 text-emerald-300" />
                    <span>{item.title}</span>
                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* CONTACT */}

          <div className="lg:col-span-3">

            <FooterHeading title="Contact Us" />

            <div className="mt-6 space-y-5">

              {/* PHONE */}

              <div className="flex items-start gap-3">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-200">
                  <Phone className="h-4 w-4" />
                </div>

                <div>

                  <p className="text-[10px] uppercase tracking-wider text-white/60">
                    Call Us
                  </p>

                  <a
                    href="tel:+919063289228"
                    className="mt-1 block text-[13px] font-semibold text-white hover:text-cyan-200"
                  >
                    +91 90632 89228
                  </a>

                  <a
                    href="tel:+917799399555"
                    className="mt-1 block text-[13px] font-semibold text-white hover:text-cyan-200"
                  >
                    +91 77993 99555
                  </a>

                </div>
              </div>

              {/* EMAIL */}

              <div className="flex items-start gap-3">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-200">
                  <Mail className="h-4 w-4" />
                </div>

                <div className="min-w-0">

                  <p className="text-[10px] uppercase tracking-wider text-white/60">
                    Email
                  </p>

                  <a
                    href="mailto:info@arkaquatech.com"
                    className="mt-1 block break-all text-[13px] font-semibold text-white hover:text-cyan-200"
                  >
                    info@arkaquatech.com
                  </a>

                </div>
              </div>

              {/* SERVICE ENQUIRY */}

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#086aa3] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-cyan-100"
              >
                Discuss Your Project
                <ArrowUpRight size={17} />
              </Link>

            </div>

          </div>

        </div>

        {/* EXPERTISE STRIP */}

        <div className="border-b border-white/10 py-9">

          <div className="mb-6 flex items-center gap-3">

            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-200">
              Our Expertise
            </span>

            <div className="h-px flex-1 bg-white/15" />

          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

            {expertise.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-4 transition duration-300 hover:border-emerald-300/30 hover:bg-white/[0.09]"
              >
                <CheckIcon />

                <span className="text-[12px] leading-6 text-white/85">
                  {item}
                </span>

              </div>
            ))}

          </div>

        </div>

        {/* OFFICE LOCATIONS */}

        <div className="py-9">

          <div className="mb-5 flex items-center gap-3">

            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-200">
              Our Locations
            </span>

            <div className="h-px flex-1 bg-white/15" />

          </div>

          <div className="grid gap-4 lg:grid-cols-2">

            {/* MAIN OFFICE */}

            <a
              href="https://www.google.com/maps/search/?api=1&query=ARK+AQUATECH,+Plot+No+12,+Near+APIIC+Building,+Autonagar,+Mangalagiri,+Chinnakakani,+Andhra+Pradesh+522503"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View ARK AQUATECH Mangalagiri office on Google Maps"
              className="group block overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.055] p-5 transition-all duration-300 hover:border-cyan-300/30 hover:bg-white/[0.09] sm:p-6"
            >

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-200">
                  <MapPin className="h-5 w-5" />
                </div>

                <div className="min-w-0">

                  <span className="inline-flex rounded-full bg-cyan-400/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.15em] text-cyan-200">
                    Main Office
                  </span>

                  <h3 className="mt-2 text-[16px] font-bold text-white">
                    Mangalagiri, Guntur
                  </h3>

                  <address className="mt-2 not-italic text-[12px] leading-6 text-white/75 sm:text-[13px]">
                    Plot No. 12, Autonagar Last Line, Near APIIC,
                    Mangalagiri, Guntur – 522503, Andhra Pradesh
                  </address>

                  <p className="mt-3 text-[11px] font-semibold text-cyan-200 transition-colors group-hover:text-white">
                    View Location on Google Maps →
                  </p>

                </div>

              </div>

            </a>

            {/* BRANCH OFFICE */}

            <a
              href="https://share.google/0s8Z7dJ0AIGWuKfa1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View ARK AQUATECH Hyderabad office on Google Maps"
              className="group block overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.055] p-5 transition-all duration-300 hover:border-emerald-300/30 hover:bg-white/[0.09] sm:p-6"
            >

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-200">
                  <Building2 className="h-5 w-5" />
                </div>

                <div className="min-w-0">

                  <span className="inline-flex rounded-full bg-emerald-400/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.15em] text-emerald-200">
                    Branch Office
                  </span>

                  <h3 className="mt-2 text-[16px] font-bold text-white">
                    Kukatpally, Hyderabad
                  </h3>

                  <address className="mt-2 not-italic text-[12px] leading-6 text-white/75 sm:text-[13px]">
                    12th Floor, Manjeera Trinity, Corporate E-Seva Lane,
                    JNTU–Hitech City Road, Near Manjeera Mall, KPHB Phase 3,
                    Kukatpally, Hyderabad – 500072, Telangana
                  </address>

                  <p className="mt-3 text-[11px] font-semibold text-emerald-200 transition-colors group-hover:text-white">
                    View Location on Google Maps →
                  </p>

                </div>

              </div>

            </a>

          </div>

        </div>

        {/* SEO FOOTER DESCRIPTION */}

        <div className="border-t border-white/10 py-7">

          <p className="text-center text-[11px] leading-7 text-white/65">
            ARK AQUATECH offers aquaculture engineering solutions,
            commercial fish farming infrastructure, Recirculating
            Aquaculture System (RAS) planning, Biofloc fish farming
            solutions, water filtration, industrial water treatment,
            hatchery engineering and aquaculture equipment solutions.
            Contact our team to discuss your aquaculture project
            requirements.
          </p>

        </div>

        {/* COPYRIGHT */}

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-center sm:flex-row">

          <p className="text-[11px] text-white/80">
            © {new Date().getFullYear()} ARK AQUATECH. All Rights Reserved.
          </p>

          <div className="flex items-center gap-5">

            <Link
              href="/privacy-policy"
              className="text-[11px] text-white/80 transition-colors hover:text-cyan-200"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="text-[11px] text-white/80 transition-colors hover:text-cyan-200"
            >
              Terms & Conditions
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}

/* =========================================================
   CHECK ICON
========================================================= */

function CheckIcon() {
  return (
    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15">
      <CheckCircle2 size={13} className="text-emerald-300" />
    </span>
  );
}

/* =========================================================
   FOOTER HEADING
========================================================= */

function FooterHeading({
  title,
  green = false,
}: {
  title: string;
  green?: boolean;
}) {
  return (
    <div>
      <h3 className="text-[16px] font-bold text-white">
        {title}
      </h3>

      <div
        className={`mt-3 h-[2px] w-8 rounded-full ${
          green ? "bg-emerald-300" : "bg-cyan-300"
        }`}
      />
    </div>
  );
}
