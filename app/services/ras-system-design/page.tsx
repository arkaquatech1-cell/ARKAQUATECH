
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Droplets,
  Gauge,
  Layers,
  Settings,
  ShieldCheck,
  Waves,
  Wrench,
} from "lucide-react";

export const metadata: Metadata = {
  title: "RAS System Design & Installation | Recirculating Aquaculture Systems",
  description:
    "ARK AQUATECH provides RAS system design, engineering, filtration, water treatment and installation solutions for commercial fish farming projects across India.",
  keywords: [
    "RAS system design",
    "RAS aquaculture system",
    "recirculating aquaculture system",
    "RAS fish farming setup",
    "RAS system installation",
    "commercial RAS fish farming",
    "RAS filtration system",
    "fish farming technology India",
  ],
  alternates: {
    canonical: "https://www.arkaquatech.com/services/ras-system-design",
  },
  openGraph: {
    title: "RAS System Design & Installation | ARK AQUATECH",
    description:
      "Explore professional RAS aquaculture system design, filtration and installation solutions by ARK AQUATECH.",
    url: "https://www.arkaquatech.com/services/ras-system-design",
    type: "website",
  },
};

const services = [
  {
    icon: Layers,
    title: "RAS System Planning",
    description:
      "Project planning based on fish species, production targets, available space and operational requirements.",
  },
  {
    icon: Waves,
    title: "Mechanical Filtration",
    description:
      "Solids removal solutions designed to help maintain water quality and reduce waste accumulation.",
  },
  {
    icon: Droplets,
    title: "Biofiltration Systems",
    description:
      "Biological filtration planning to support beneficial bacteria and ammonia management.",
  },
  {
    icon: Gauge,
    title: "Water Quality Management",
    description:
      "System planning for dissolved oxygen, pH, temperature and other important water parameters.",
  },
  {
    icon: Settings,
    title: "Aeration & Oxygenation",
    description:
      "Aeration and oxygen supply solutions designed around fish stocking density and system requirements.",
  },
  {
    icon: Wrench,
    title: "Installation Support",
    description:
      "Equipment integration, system setup and commissioning support for aquaculture projects.",
  },
];

const faqs = [
  {
    question: "What is an RAS aquaculture system?",
    answer:
      "RAS stands for Recirculating Aquaculture System. It is a fish farming system that treats and reuses water through filtration and water management processes, reducing the need for continuous water replacement.",
  },
  {
    question: "How does a Recirculating Aquaculture System work?",
    answer:
      "Water from fish tanks passes through treatment stages such as mechanical filtration, biological filtration and other water management equipment before being returned to the culture tanks.",
  },
  {
    question: "Which fish can be cultured in RAS?",
    answer:
      "RAS can be designed for different fish species depending on their biological requirements, water temperature, oxygen needs, stocking density and market demand. Species selection should be evaluated during project planning.",
  },
  {
    question: "What equipment is required for an RAS setup?",
    answer:
      "Typical RAS equipment may include fish tanks, mechanical filters, biofilters, pumps, aeration or oxygenation equipment, plumbing, monitoring instruments and water treatment components. The final equipment list depends on the project design.",
  },
  {
    question: "What is the cost of an RAS fish farming system?",
    answer:
      "RAS project cost depends on production capacity, fish species, tank volume, filtration technology, equipment specifications, automation and site requirements. A project-specific assessment is needed for an accurate quotation.",
  },
  {
    question: "Does ARK AQUATECH provide RAS project support across India?",
    answer:
      "ARK AQUATECH can discuss RAS project requirements for customers across India. Project location, installation scope and service availability should be confirmed during consultation.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "RAS System Design",
      serviceType: "Recirculating Aquaculture System Design and Installation",
      description:
        "RAS aquaculture system planning, filtration, water treatment, engineering and installation support.",
      provider: {
        "@type": "Organization",
        name: "ARK AQUATECH",
        url: "https://www.arkaquatech.com/",
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      url: "https://www.arkaquatech.com/services/ras-system-design",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.arkaquatech.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: "https://www.arkaquatech.com/services",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "RAS System Design",
          item: "https://www.arkaquatech.com/services/ras-system-design",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function RASSystemDesignPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-[#071B2B] px-5 py-20 text-white md:px-8 md:py-28 lg:py-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_20%,rgba(14,165,233,0.22),transparent_35%),radial-gradient(circle_at_10%_90%,rgba(16,185,129,0.15),transparent_35%)]" />

        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-14">
          {/* LEFT CONTENT */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-200">
              <Droplets size={16} />
              Advanced Aquaculture Technology
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              RAS System Design &{" "}
              <span className="text-cyan-300">Installation</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
              Build a smarter aquaculture operation with professionally
              planned Recirculating Aquaculture Systems. ARK AQUATECH
              supports RAS project planning, filtration, water treatment
              and system integration.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-6 py-3.5 font-semibold text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-cyan-300 hover:shadow-lg hover:shadow-cyan-400/20"
              >
                Discuss Your RAS Project
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/services"
                className="rounded-lg border border-white/25 px-6 py-3.5 font-semibold text-white transition duration-300 hover:border-cyan-300 hover:bg-white/10"
              >
                Explore Services
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-4 text-sm text-slate-300">
              {[
                "System Planning",
                "Filtration Solutions",
                "Project Support",
              ].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="text-cyan-300" size={17} />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE IMAGE */}
          <div className="relative mt-4 lg:mt-0">
            <div className="absolute -inset-5 rounded-3xl bg-cyan-400/20 blur-3xl" />

            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-2 shadow-2xl backdrop-blur-xl">
              <div className="relative aspect-[5/4] w-full overflow-hidden rounded-2xl bg-[#0B2A3C]">
                <Image
                  src="/Services/ras-system-design.png"
                  alt="RAS System Design and Installation by ARK AQUATECH"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </div>

            {/* FLOATING INFORMATION CARD */}
            <div className="absolute -bottom-8 left-4 right-4 rounded-2xl border border-white/15 bg-[#0B2A3C]/95 p-5 shadow-2xl backdrop-blur-xl sm:left-8 sm:right-8 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                Advanced Aquaculture
              </p>

              <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                RAS System Engineering
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-300">
                Integrated fish tanks, mechanical filtration, biofiltration
                and water circulation system planning.
              </p>

              <div className="mt-5 grid grid-cols-3 gap-2">
                {["Filtration", "Aeration", "Monitoring"].map((item) => (
                  <div
                    key={item}
                    className="rounded-lg border border-cyan-300/15 bg-cyan-300/10 px-2 py-3 text-center text-xs font-medium text-cyan-100"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="h-12 lg:h-8" />
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-5 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-semibold uppercase tracking-[0.2em] text-cyan-700">
              Understanding RAS
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
              What Is a Recirculating Aquaculture System?
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              A Recirculating Aquaculture System (RAS) is a fish farming
              technology that treats and reuses water within a controlled
              production environment. Instead of depending entirely on
              continuous fresh water supply, RAS uses filtration and water
              treatment processes to maintain suitable conditions for fish.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              A properly planned RAS facility integrates fish culture tanks,
              solids removal, biological filtration, pumps, aeration,
              oxygenation and water quality monitoring. Each component must
              be selected according to the species, stocking density and
              production goals.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              ARK AQUATECH helps businesses explore RAS system design and
              project requirements for commercial aquaculture applications.
            </p>
          </div>

          <div className="rounded-3xl bg-slate-50 p-8 md:p-10">
            <h3 className="text-2xl font-bold text-slate-900">
              How RAS Works
            </h3>

            <div className="mt-8 space-y-5">
              {[
                ["01", "Fish Culture Tanks", "Fish are raised in controlled tanks."],
                ["02", "Mechanical Filtration", "Solid waste is separated from circulating water."],
                ["03", "Biological Filtration", "Beneficial bacteria help process dissolved waste."],
                ["04", "Water Treatment", "Water quality is managed based on system needs."],
                ["05", "Water Recirculation", "Treated water is returned to the fish tanks."],
              ].map(([number, title, description]) => (
                <div key={number} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-100 font-bold text-cyan-800">
                    {number}
                  </span>

                  <div>
                    <h4 className="font-semibold text-slate-900">{title}</h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-slate-50 px-5 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-semibold uppercase tracking-[0.2em] text-cyan-700">
              Our Capabilities
            </p>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">
              RAS System Design & Engineering Solutions
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Key components and services considered when planning a
              recirculating aquaculture facility.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-xl"
                >
                  <div className="mb-6 inline-flex rounded-xl bg-cyan-50 p-4 text-cyan-700 transition group-hover:bg-cyan-500 group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DESIGN FACTORS */}
      <section className="px-5 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="font-semibold uppercase tracking-[0.2em] text-cyan-700">
              Project Engineering
            </p>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">
              Important Factors in RAS Facility Design
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Successful RAS planning requires more than selecting tanks and
              filters. The complete system must be designed around biological
              loading, water flow, filtration capacity and operational needs.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {[
              {
                title: "Fish Species & Stocking Density",
                description:
                  "Species selection and stocking density influence tank size, oxygen demand, feeding load and filtration requirements.",
              },
              {
                title: "Tank Size & Water Flow",
                description:
                  "Tank dimensions, circulation patterns and water flow must be planned to support fish welfare and waste collection.",
              },
              {
                title: "Mechanical & Biological Filtration",
                description:
                  "Filtration components should be selected based on feed input, waste load and the biological capacity required.",
              },
              {
                title: "Oxygen Supply & Aeration",
                description:
                  "Oxygenation equipment should account for fish biomass, respiration, water temperature and backup requirements.",
              },
              {
                title: "Water Quality Monitoring",
                description:
                  "Monitoring plans should cover relevant parameters such as dissolved oxygen, pH, temperature and ammonia.",
              },
              {
                title: "Power & Backup Planning",
                description:
                  "Pumps, aeration and essential equipment need appropriate electrical planning and contingency arrangements.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 p-6"
              >
                <div className="flex items-start gap-4">
                  <ShieldCheck
                    className="mt-1 shrink-0 text-cyan-700"
                    size={23}
                  />

                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-[#071B2B] px-5 py-20 text-white md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Our Approach
            </p>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              From Project Planning to RAS Setup
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-4">
            {[
              ["01", "Requirement Analysis", "Understand your site, species, production target and project needs."],
              ["02", "System Design", "Plan tanks, filtration, water circulation and equipment requirements."],
              ["03", "Installation Planning", "Coordinate equipment selection, integration and setup requirements."],
              ["04", "Testing & Support", "Review system operation, water quality and commissioning requirements."],
            ].map(([number, title, description]) => (
              <div key={number} className="border-t border-cyan-400/40 pt-6">
                <span className="text-4xl font-bold text-cyan-300">
                  {number}
                </span>

                <h3 className="mt-5 text-xl font-bold">{title}</h3>

                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COST */}
      <section className="px-5 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-semibold uppercase tracking-[0.2em] text-cyan-700">
              Project Investment
            </p>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">
              What Determines RAS System Cost?
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              The cost of a RAS fish farming project varies depending on its
              production capacity, technology and site conditions. A detailed
              project assessment is important before preparing a quotation.
            </p>

            <ul className="mt-7 space-y-4">
              {[
                "Required fish production capacity",
                "Fish species and stocking density",
                "Number and size of culture tanks",
                "Mechanical and biological filtration",
                "Pumps, aeration and oxygenation equipment",
                "Automation and monitoring requirements",
                "Installation and site infrastructure",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-1 shrink-0 text-emerald-600"
                    size={19}
                  />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-slate-50 p-8 md:p-10">
            <h3 className="text-2xl font-bold text-slate-900">
              Request a RAS Project Assessment
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              Share your project requirements with ARK AQUATECH to discuss
              suitable system design, equipment and implementation needs.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Project location",
                "Proposed fish species",
                "Target production capacity",
                "Available land or building area",
                "Expected project timeline",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl bg-white p-4"
                >
                  <CheckCircle2 className="text-cyan-700" size={19} />
                  <span className="text-sm font-medium text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#087F8C] px-6 py-4 font-semibold text-white transition hover:bg-[#066570]"
            >
              Request Project Consultation
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* RELATED SERVICES */}
      <section className="bg-slate-50 px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-slate-900">
            Explore Related Aquaculture Services
          </h2>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Biofloc Fish Farming",
                href: "/services/biofloc-fish-farming",
              },
              {
                title: "Biofloc Tank Setup",
                href: "/services/biofloc-tank-setup",
              },
              {
                title: "Advanced Aquaculture Systems",
                href: "/services/advanced-aquaculture-systems",
              },
              {
                title: "Shrimp Farming Setup",
                href: "/services/shrimp-farming-setup",
              },
              {
                title: "Hatchery Design Solutions",
                href: "/services/hatchery-design-solutions",
              },
              {
                title: "All Services",
                href: "/services",
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 font-semibold text-slate-800 transition hover:border-cyan-400 hover:text-cyan-700"
              >
                {item.title}
                <ArrowRight size={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 py-20 md:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="font-semibold uppercase tracking-[0.2em] text-cyan-700">
              Frequently Asked Questions
            </p>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">
              RAS System Design FAQs
            </h2>
          </div>

          <div className="mt-12 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-slate-200 bg-white p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
                  {faq.question}

                  <ChevronDown
                    size={20}
                    className="shrink-0 text-cyan-700 transition group-open:rotate-180"
                  />
                </summary>

                <p className="mt-4 leading-7 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 pb-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-[#07566B] to-[#087F8C] px-7 py-14 text-center text-white md:px-16 md:py-20">
          <p className="font-semibold uppercase tracking-[0.2em] text-cyan-100">
            Start Your Aquaculture Project
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-bold md:text-5xl">
            Planning a Commercial RAS Fish Farming Project?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-cyan-50">
            Connect with ARK AQUATECH to discuss your project goals,
            system requirements and RAS aquaculture solutions.
          </p>

          <Link
            href="/contact"
            className="mt-9 inline-flex items-center gap-2 rounded-lg bg-white px-7 py-4 font-bold text-[#07566B] transition hover:bg-cyan-50"
          >
            Contact ARK AQUATECH
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}
