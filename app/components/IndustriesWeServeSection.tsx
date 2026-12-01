
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Fish,
  Waves,
  Factory,
  Droplets,
  Microscope,
  Cpu,
} from "lucide-react";

const industries = [
  {
    number: "01",
    title: "Commercial Fish Farming",
    description:
      "Explore modern fish farming infrastructure designed around production goals, water quality management and efficient aquaculture operations. We support Biofloc and other commercial fish farming project requirements.",
    keyword: "Commercial Fish Farming Solutions",
    image:
      "https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=900&q=85",
    alt: "Commercial fish farming and aquaculture facility",
    href: "/services/biofloc-fish-farming",
    icon: Fish,
  },
  {
    number: "02",
    title: "RAS Aquaculture",
    description:
      "Recirculating Aquaculture System solutions combine fish culture tanks, mechanical filtration, biological filtration and water circulation to support controlled fish farming environments.",
    keyword: "RAS Aquaculture System Design",
    image:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=900&q=85",
    alt: "Water environment representing recirculating aquaculture systems",
    href: "/services/ras-system-design",
    icon: Waves,
  },
  {
    number: "03",
    title: "Shrimp Farming",
    description:
      "Plan shrimp farming infrastructure with consideration for pond or tank requirements, water management, aeration and operational conditions for aquaculture production.",
    keyword: "Shrimp Farming Infrastructure",
    image:
      "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=900&q=85",
    alt: "Shrimp aquaculture and seafood farming",
    href: "/services/shrimp-farming-setup",
    icon: Droplets,
  },
  {
    number: "04",
    title: "Industrial Water Treatment",
    description:
      "Water treatment and industrial RO plant solutions designed around source water quality, treatment capacity, application requirements and operational needs.",
    keyword: "Industrial Water Treatment Solutions",
    image:
      "https://images.unsplash.com/photo-1532102235608-dc8fc689c9ab?w=900&q=85",
    alt: "Industrial water treatment infrastructure",
    href: "/services/industrial-water-treatment-solutions",
    icon: Factory,
  },
  {
    number: "05",
    title: "Hatchery Development",
    description:
      "Aquaculture hatchery planning considers water quality, tanks, filtration, aeration and controlled environments to support fish breeding and early-stage development.",
    keyword: "Aquaculture Hatchery Design",
    image:
      "https://images.unsplash.com/photo-1498654200943-1088dd4438ae?w=900&q=85",
    alt: "Aquatic environment for hatchery and aquaculture development",
    href: "/services/hatchery-design-solutions",
    icon: Microscope,
  },
  {
    number: "06",
    title: "Smart Aquaculture",
    description:
      "Technology-led aquaculture solutions can integrate monitoring, sensors, automation and connected systems to help operators understand important farming conditions.",
    keyword: "Smart Aquaculture and IoT Automation",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=85",
    alt: "Technology and electronics for smart aquaculture automation",
    href: "/services/advanced-aquaculture-systems",
    icon: Cpu,
  },
];

export default function IndustriesWeServeSection() {
  return (
    <section
      aria-labelledby="industries-heading"
      className="relative overflow-hidden bg-[#03131d] px-5 py-20 md:px-8 md:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
            Our Industry Expertise
          </span>

          <h2
            id="industries-heading"
            className="mt-6 text-3xl font-bold leading-tight text-white md:text-5xl"
          >
            Aquaculture & Water Treatment
            <span className="block text-cyan-400">
              Solutions Across Industries
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-slate-300 md:text-base">
            ARK AQUATECH works across aquaculture engineering, commercial
            fish farming, Biofloc systems, RAS technology, shrimp farming
            infrastructure and industrial water treatment. Discover
            solutions designed around different project requirements.
          </p>
        </div>

        {/* Industry cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0a202d] transition duration-500 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-[0_20px_60px_rgba(6,182,212,0.12)]"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#061721] via-black/10 to-transparent" />

                  <span className="absolute left-5 top-5 rounded-lg border border-white/20 bg-black/40 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                    {item.number}
                  </span>

                  <div className="absolute bottom-5 left-5 flex items-center gap-2">
                    <span className="rounded-lg bg-cyan-400 p-2.5 text-[#03131d]">
                      <Icon size={20} />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-cyan-200">
                      {item.keyword}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white transition group-hover:text-cyan-300">
                    {item.title}
                  </h3>

                  <p className="mt-3 min-h-[104px] text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>

                  <Link
                    href={item.href}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-white"
                    aria-label={`Explore ${item.title} solutions`}
                  >
                    Explore Solutions
                    <ArrowUpRight
                      size={17}
                      className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom content */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-2xl border border-cyan-400/20 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 p-7 text-center md:flex-row md:p-9 md:text-left">
          <div>
            <h3 className="text-xl font-bold text-white md:text-2xl">
              Planning an Aquaculture Project?
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-7 text-slate-300">
              Discuss your fish farming, RAS, Biofloc or water treatment
              requirements with the ARK AQUATECH team.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-cyan-400 px-6 py-3.5 text-sm font-bold text-[#03131d] transition hover:bg-white"
          >
            Discuss Your Project
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
