
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Droplets,
  Fish,
  Waves,
  Factory,
  Microscope,
  Cpu,
} from "lucide-react";

const solutions = [
  {
    number: "01",
    title: "Biofloc Fish Farming",
    subtitle: "Modern Fish Farming Technology",
    description:
      "Explore Biofloc fish farming systems with tank planning, aeration, water management and infrastructure solutions for commercial aquaculture projects.",
    image: "/images/solutions/biofloc-fish-farming.jpg",
    alt: "Biofloc fish farming circular tank system",
    href: "/services/biofloc-fish-farming",
    icon: Fish,
    keyword: "Biofloc Fish Farming Systems",
  },
  {
    number: "02",
    title: "RAS Aquaculture Systems",
    subtitle: "Recirculating Aquaculture Technology",
    description:
      "Discover RAS solutions integrating fish tanks, mechanical filtration, biological filtration and water recirculation for controlled fish farming.",
    image: "/images/solutions/ras-aquaculture.jpg",
    alt: "RAS recirculating aquaculture fish farming system",
    href: "/services/ras-system-design",
    icon: Waves,
    keyword: "RAS System Design",
  },
  {
    number: "03",
    title: "Industrial Water Treatment",
    subtitle: "Advanced Water Purification",
    description:
      "Explore industrial RO plants and water treatment solutions designed according to source water quality, treatment capacity and application requirements.",
    image: "/images/solutions/industrial-water-treatment.jpg",
    alt: "Industrial reverse osmosis water treatment equipment",
    href: "/services/industrial-water-treatment-solutions",
    icon: Droplets,
    keyword: "Industrial RO Plant Solutions",
  },
  {
    number: "04",
    title: "Shrimp Farming Setup",
    subtitle: "Aquaculture Infrastructure",
    description:
      "Plan shrimp farming infrastructure with appropriate tank or pond systems, aeration, water circulation and water quality management.",
    image: "/images/solutions/shrimp-farming.jpg",
    alt: "Commercial shrimp farming aquaculture facility",
    href: "/services/shrimp-farming-setup",
    icon: Waves,
    keyword: "Shrimp Farming Solutions",
  },
  {
    number: "05",
    title: "Hatchery Design Solutions",
    subtitle: "Fish Breeding Infrastructure",
    description:
      "Explore hatchery planning with culture tanks, water treatment, filtration, aeration and controlled environmental requirements.",
    image: "/images/solutions/hatchery-design.jpg",
    alt: "Aquaculture fish hatchery tanks and infrastructure",
    href: "/services/hatchery-design-solutions",
    icon: Microscope,
    keyword: "Aquaculture Hatchery Design",
  },
  {
    number: "06",
    title: "Advanced Aquaculture Systems",
    subtitle: "Smart Farming & Automation",
    description:
      "Explore technology-led aquaculture solutions using monitoring, sensors and automation to support better visibility into farming conditions.",
    image: "/images/solutions/advanced-aquaculture.jpg",
    alt: "Smart aquaculture monitoring and automation technology",
    href: "/services/advanced-aquaculture-systems",
    icon: Cpu,
    keyword: "Smart Aquaculture Technology",
  },
];

export default function AquacultureSolutionsSection() {
  return (
    <section
      aria-labelledby="solutions-heading"
      className="relative overflow-hidden bg-[#061a26] px-5 py-20 md:px-8 md:py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
            What We Offer
          </span>

          <h2
            id="solutions-heading"
            className="mt-6 text-3xl font-bold leading-tight text-white md:text-5xl"
          >
            Complete Aquaculture
            <span className="block text-cyan-400">
              & Water Treatment Solutions
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-slate-300 md:text-base">
            From Biofloc fish farming and RAS aquaculture systems to industrial
            water treatment and smart farming technologies, ARK AQUATECH
            brings different aquaculture engineering solutions together.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution) => {
            const Icon = solution.icon;

            return (
              <article
                key={solution.number}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b2533] transition duration-500 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-[0_20px_60px_rgba(6,182,212,0.12)]"
              >
                {/* Image */}
                <div className="relative h-60 overflow-hidden">
                  <Image
                    src={solution.image}
                    alt={solution.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#071a25] via-black/10 to-transparent" />

                  <span className="absolute left-5 top-5 rounded-lg border border-white/20 bg-black/40 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                    {solution.number}
                  </span>

                  <div className="absolute bottom-5 right-5 rounded-xl border border-white/20 bg-black/40 p-3 text-cyan-300 backdrop-blur-md">
                    <Icon size={23} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                    {solution.subtitle}
                  </p>

                  <h3 className="mt-3 text-xl font-bold text-white transition group-hover:text-cyan-300">
                    {solution.title}
                  </h3>

                  <p className="mt-3 min-h-[108px] text-sm leading-7 text-slate-400">
                    {solution.description}
                  </p>

                  <div className="mt-5 border-t border-white/10 pt-5">
                    <Link
                      href={solution.href}
                      aria-label={`Explore ${solution.title}`}
                      className="inline-flex items-center gap-2 text-sm font-bold text-cyan-300 transition hover:text-white"
                    >
                      Explore Solution
                      <ArrowUpRight
                        size={18}
                        className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <p className="text-sm text-slate-300 md:text-base">
            Looking for a solution for your aquaculture or water treatment
            project?
          </p>

          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-7 py-3.5 text-sm font-bold text-[#03131d] transition hover:bg-white"
          >
            Talk to Our Team
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
