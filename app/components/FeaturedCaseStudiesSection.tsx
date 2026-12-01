
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  MapPin,
  Building2,
  Fish,
  Droplets,
  Waves,
} from "lucide-react";

const projects = [
  {
    number: "01",
    category: "Biofloc Aquaculture",
    title: "Commercial Biofloc Fish Farming Project",
    description:
      "An aquaculture project focused on Biofloc fish farming infrastructure, tank planning, aeration arrangements and water management requirements.",
    location: "Add Actual Project Location",
    image: "/images/projects/biofloc-project.jpg",
    alt: "ARK AQUATECH Biofloc fish farming project",
    icon: Fish,
    href: "/services/biofloc-tank-setup",
  },
  {
    number: "02",
    category: "RAS Aquaculture",
    title: "Recirculating Aquaculture System Project",
    description:
      "A project concept focused on recirculating aquaculture infrastructure, including fish culture tanks, filtration planning and water circulation.",
    location: "Add Actual Project Location",
    image: "/images/projects/ras-project.jpg",
    alt: "RAS recirculating aquaculture system project",
    icon: Waves,
    href: "/services/ras-system-design",
  },
  {
    number: "03",
    category: "Water Treatment",
    title: "Industrial Water Treatment Project",
    description:
      "An industrial water treatment project involving treatment requirements, equipment planning and water purification infrastructure.",
    location: "Add Actual Project Location",
    image: "/images/projects/water-treatment-project.jpg",
    alt: "Industrial water treatment plant project",
    icon: Droplets,
    href: "/services/industrial-water-treatment-solutions",
  },
];

export default function FeaturedCaseStudiesSection() {
  return (
    <section
      aria-labelledby="case-studies-heading"
      className="relative overflow-hidden bg-[#03131d] px-5 py-20 md:px-8 md:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
              Project Portfolio
            </span>

            <h2
              id="case-studies-heading"
              className="mt-6 text-3xl font-bold leading-tight text-white md:text-5xl"
            >
              Aquaculture Engineering
              <span className="block text-cyan-400">
                Projects & Case Studies
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-300 md:text-base">
              Explore aquaculture engineering and water treatment project
              examples. Discover how project planning, system design and
              infrastructure requirements come together across different
              aquaculture applications.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-cyan-300 transition hover:text-white"
          >
            View All Projects
            <ArrowUpRight size={18} />
          </Link>
        </div>

        {/* Project cards */}
        <div className="mt-14 grid gap-7 lg:grid-cols-3">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <article
                key={project.number}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0a202d] transition duration-500 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-[0_20px_60px_rgba(6,182,212,0.12)]"
              >
                {/* Project image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#061721] via-black/10 to-transparent" />

                  <span className="absolute left-5 top-5 rounded-lg border border-white/20 bg-black/40 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                    PROJECT {project.number}
                  </span>

                  <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-3 py-2 text-xs font-bold text-[#03131d]">
                    <Icon size={15} />
                    {project.category}
                  </span>
                </div>

                {/* Project details */}
                <div className="p-6">
                  <h3 className="text-xl font-bold leading-snug text-white transition group-hover:text-cyan-300">
                    {project.title}
                  </h3>

                  <p className="mt-4 min-h-[105px] text-sm leading-7 text-slate-400">
                    {project.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-5 text-sm text-slate-400">
                    <MapPin size={17} className="shrink-0 text-cyan-400" />
                    {project.location}
                  </div>

                  <Link
                    href={project.href}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-cyan-300 transition hover:text-white"
                  >
                    Explore Related Solution
                    <ArrowUpRight
                      size={18}
                      className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 rounded-2xl border border-white/10 bg-gradient-to-r from-[#0b2a39] to-[#0c3545] p-8 md:flex md:items-center md:justify-between md:gap-8">
          <div>
            <div className="flex items-center gap-2 text-cyan-300">
              <Building2 size={20} />
              <span className="text-xs font-bold uppercase tracking-[0.2em]">
                Your Project, Our Focus
              </span>
            </div>

            <h3 className="mt-4 text-2xl font-bold text-white">
              Have an Aquaculture Project in Mind?
            </h3>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
              Tell us about your project requirements, production goals
              and location. Let's discuss a suitable engineering solution.
            </p>
          </div>

          <Link
            href="/contact"
            className="mt-7 inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-cyan-400 px-6 py-3.5 text-sm font-bold text-[#03131d] transition hover:bg-white md:mt-0"
          >
            Start a Project Discussion
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
