
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Droplets,
  Gauge,
  Microscope,
  ShieldCheck,
  Waves,
  Settings,
} from "lucide-react";

const qualityFeatures = [
  {
    icon: Droplets,
    title: "Water Quality Management",
    description:
      "Water quality planning considers important parameters such as pH, temperature, dissolved oxygen and ammonia to support suitable aquaculture conditions.",
  },
  {
    icon: Waves,
    title: "Filtration & Water Treatment",
    description:
      "Mechanical and biological filtration requirements are evaluated according to system design, fish biomass and operational water quality needs.",
  },
  {
    icon: Gauge,
    title: "System Performance Planning",
    description:
      "Water flow, circulation, aeration and equipment capacity are considered when planning efficient aquaculture infrastructure.",
  },
  {
    icon: Microscope,
    title: "Technical Assessment",
    description:
      "Project requirements, fish species, production targets and site conditions are considered before selecting suitable system components.",
  },
  {
    icon: Settings,
    title: "Equipment Integration",
    description:
      "Pumps, filters, aeration systems, sensors and supporting equipment are planned to work together within the proposed system.",
  },
  {
    icon: ShieldCheck,
    title: "Operational Support",
    description:
      "System operation, routine monitoring, maintenance requirements and equipment checks are important considerations for long-term operation.",
  },
];

const engineeringSteps = [
  "Understand project requirements and production objectives",
  "Evaluate site conditions and water requirements",
  "Plan filtration, circulation and aeration systems",
  "Select equipment according to system specifications",
  "Review installation and operational requirements",
];

export default function QualityStandardsSection() {
  return (
    <section
      aria-labelledby="quality-heading"
      className="relative overflow-hidden bg-gradient-to-br from-[#f5f7ff] via-[#eef4ff] to-[#f3fff6] px-5 py-20 sm:py-16 md:px-8 lg:py-20"
    >
      {/* PREMIUM BACKGROUND EFFECTS */}

      <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
        {/* BLUE GLOW */}

        <div className="absolute -left-32 -top-32 h-[400px] w-[400px] rounded-full bg-[#15176B]/10 blur-[120px]" />

        {/* GREEN GLOW */}

        <div className="absolute -bottom-40 -right-32 h-[380px] w-[380px] rounded-full bg-[#63C96A]/20 blur-[120px]" />

        {/* SUBTLE GRID */}

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(21,23,107,0.08) 1px, transparent 1px), linear-gradient(to right, rgba(21,23,107,0.08) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* SECTION HEADING */}

        <div className="mx-auto max-w-4xl text-center">

          <div className="inline-flex items-center gap-2 rounded-full border border-[#15176B]/10 bg-white/80 px-5 py-2.5 shadow-lg backdrop-blur-xl">

            <ShieldCheck className="h-4 w-4 text-[#63C96A]" />

            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#15176B]">
              Engineering Excellence
            </span>

          </div>

          <h2
            id="quality-heading"
            className="mt-7 text-[36px] font-black leading-[1.05] tracking-[-0.04em] text-[#0F172A] sm:text-[48px] lg:text-[62px]"
          >
            Aquaculture Engineering

            <span className="mt-2 block bg-gradient-to-r from-[#63C96A] via-[#15176B] to-[#63C96A] bg-clip-text text-transparent">
              Quality & System Planning
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-3xl text-[15px] leading-[1.9] text-slate-600 sm:text-base">
            ARK AQUATECH focuses on aquaculture engineering, water quality
            management, filtration systems, equipment planning and modern
            fish farming infrastructure. We consider technical and
            operational requirements when planning Biofloc, RAS and
            industrial water treatment solutions.
          </p>

        </div>

        {/* MAIN IMAGE AND ENGINEERING CONTENT */}

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2">

          {/* IMAGE */}

          <div className="group relative min-h-[360px] overflow-hidden rounded-[30px] border border-[#15176B]/10 shadow-[0_20px_60px_rgba(21,23,107,0.10)] md:min-h-[470px]">

             <Image
    src="/Services/water-quality-testing.png"
    alt="Aquaculture engineering and quality system planning"
    fill
    className="object-contain"
    sizes="(max-width: 1024px) 100vw, 50vw"
  />

            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-transparent to-transparent" />

            {/* IMAGE CONTENT */}

            <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/30 bg-white/90 p-6 shadow-xl backdrop-blur-xl">

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#63C96A]">
                Engineering Focus
              </p>

              <h3 className="mt-3 text-2xl font-bold text-[#0F172A]">
                Better Planning. Smarter Aquaculture.
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Technical planning for water management, filtration and
                modern aquaculture infrastructure.
              </p>

            </div>
          </div>

          {/* ENGINEERING CONTENT */}

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#63C96A]">
              Our Technical Approach
            </p>

            <h3 className="mt-4 text-2xl font-bold leading-tight text-[#0F172A] md:text-3xl">
              Important Factors Behind Aquaculture System Performance
            </h3>

            <p className="mt-5 text-sm leading-8 text-slate-600 md:text-base">
              Every aquaculture project has different biological,
              technical and operational requirements. System components
              should be selected according to the project rather than
              using the same design for every application.
            </p>

            {/* ENGINEERING STEPS */}

            <div className="mt-8 space-y-4">

              {engineeringSteps.map((step, index) => (
                <div
                  key={step}
                  className="group flex items-start gap-4 rounded-xl border border-[#15176B]/5 bg-white/65 p-3.5 transition duration-300 hover:border-[#63C96A]/40 hover:bg-white hover:shadow-lg"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#15176B] to-[#63C96A] text-sm font-bold text-white shadow-md">
                    0{index + 1}
                  </span>

                  <p className="pt-1.5 text-sm font-medium leading-7 text-slate-700">
                    {step}
                  </p>

                </div>
              ))}

            </div>

            {/* CTA */}

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#15176B] to-[#63C96A] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#15176B]/15 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              Discuss Your Requirements
              <ArrowUpRight size={18} />
            </Link>

          </div>
        </div>

        {/* QUALITY FEATURE CARDS */}

        <div className="mt-20">

          <div className="mb-10 text-center">

            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#63C96A]">
              Our Engineering Capabilities
            </p>

            <h3 className="mt-4 text-3xl font-bold text-[#0F172A] md:text-4xl">
              Key Engineering Considerations
            </h3>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 md:text-base">
              Technical areas considered when developing aquaculture
              engineering and industrial water treatment projects.
            </p>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {qualityFeatures.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="group relative overflow-hidden rounded-[28px] border border-[#15176B]/10 bg-white/75 p-7 shadow-[0_10px_40px_rgba(21,23,107,0.06)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-[#63C96A]/40 hover:shadow-[0_20px_50px_rgba(21,23,107,0.12)]"
                >

                  {/* HOVER EFFECT */}

                  <div className="absolute inset-0 bg-gradient-to-br from-[#15176B]/[0.03] to-[#63C96A]/[0.08] opacity-0 transition duration-500 group-hover:opacity-100" />

                  {/* ICON */}

                  <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-[#15176B] to-[#63C96A] shadow-lg transition duration-500 group-hover:scale-110">
                    <Icon className="h-7 w-7 text-white" />
                  </div>

                  {/* CONTENT */}

                  <div className="relative z-10">

                    <h4 className="mt-6 text-xl font-bold leading-tight text-[#0F172A] transition group-hover:text-[#15176B]">
                      {feature.title}
                    </h4>

                    <p className="mt-4 text-sm leading-[1.9] text-slate-600">
                      {feature.description}
                    </p>

                    <div className="mt-5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#15176B]">
                      <CheckCircle2 size={15} className="text-[#63C96A]" />
                      Engineering Focus
                    </div>

                  </div>

                </article>
              );
            })}

          </div>
        </div>

        {/* RELATED SERVICES */}

        <div className="mt-16 rounded-[28px] border border-[#15176B]/10 bg-white/75 p-7 shadow-[0_10px_40px_rgba(21,23,107,0.05)] backdrop-blur-xl sm:p-9">

          <div className="text-center">

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#63C96A]">
              Explore Our Solutions
            </p>

            <h3 className="mt-3 text-2xl font-bold text-[#0F172A] md:text-3xl">
              Aquaculture & Water Treatment Services
            </h3>

          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">

            {[
              {
                title: "RAS System Design",
                href: "/services/ras-system-design",
              },
              {
                title: "Biofloc Tank Setup",
                href: "/services/biofloc-tank-setup",
              },
              {
                title: "Water Treatment",
                href: "/services/industrial-water-treatment-solutions",
              },
            ].map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="rounded-xl border border-[#15176B]/10 bg-white px-5 py-3 text-sm font-semibold text-[#15176B] transition duration-300 hover:border-[#63C96A]/50 hover:bg-gradient-to-r hover:from-[#15176B] hover:to-[#63C96A] hover:text-white"
              >
                {service.title}
              </Link>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}
