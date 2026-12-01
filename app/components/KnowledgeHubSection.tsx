
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Clock3,
  GraduationCap,
} from "lucide-react";

const articles = [
  {
    category: "BIOFLOC FISH FARMING",
    title: "Biofloc Fish Farming: Complete Guide for Beginners",
    description:
      "Understand Biofloc fish farming, tank infrastructure, aeration, water quality management and the important factors involved in planning a commercial Biofloc project.",
    image: "/images/blog/biofloc-farming-guide.jpg",
    alt: "Biofloc fish farming tank infrastructure",
    href: "/blog/biofloc-fish-farming-guide",
    readTime: "8 min read",
    date: "Aquaculture Guide",
  },
  {
    category: "RAS AQUACULTURE",
    title: "What Is an RAS Aquaculture System and How Does It Work?",
    description:
      "Explore recirculating aquaculture technology, including fish tanks, mechanical filtration, biofilters, water circulation and essential system components.",
    image: "/images/blog/ras-aquaculture-guide.jpg",
    alt: "Recirculating aquaculture system filtration equipment",
    href: "/blog/ras-aquaculture-system-guide",
    readTime: "7 min read",
    date: "Technical Guide",
  },
  {
    category: "PROJECT PLANNING",
    title: "Biofloc Fish Farming Setup Cost: Important Factors",
    description:
      "Learn about the factors that influence Biofloc project costs, including tank capacity, aeration, water management, equipment and infrastructure requirements.",
    image: "/images/blog/biofloc-setup-cost.jpg",
    alt: "Commercial Biofloc fish farming tank setup",
    href: "/blog/biofloc-fish-farming-setup-cost",
    readTime: "6 min read",
    date: "Project Guide",
  },
  {
    category: "WATER QUALITY",
    title: "Water Quality Management in Commercial Fish Farming",
    description:
      "Understand the role of dissolved oxygen, pH, temperature and ammonia monitoring in maintaining suitable water conditions for aquaculture.",
    image: "/images/blog/aquaculture-water-quality.jpg",
    alt: "Aquaculture water quality testing equipment",
    href: "/blog/aquaculture-water-quality-management",
    readTime: "6 min read",
    date: "Aquaculture Guide",
  },
];

export default function KnowledgeHubSection() {
  return (
    <section
      aria-labelledby="knowledge-heading"
      className="relative overflow-hidden bg-[#061a26] px-5 py-20 md:px-8 md:py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
              <GraduationCap size={16} />
              Knowledge & Insights
            </span>

            <h2
              id="knowledge-heading"
              className="mt-6 text-3xl font-bold leading-tight text-white md:text-5xl"
            >
              Aquaculture Knowledge Hub
              <span className="block text-cyan-400">
                Guides, Insights & Resources
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-300 md:text-base">
              Explore educational resources about Biofloc fish farming,
              RAS aquaculture systems, project planning, water quality
              management and modern aquaculture engineering.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-cyan-300 transition hover:text-white"
          >
            View All Articles
            <ArrowUpRight size={18} />
          </Link>
        </div>

        {/* Blog cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((article, index) => (
            <article
              key={article.href}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0b2533] transition duration-500 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-[0_20px_60px_rgba(6,182,212,0.12)]"
            >
              {/* Article image */}
              <Link
                href={article.href}
                aria-label={`Read ${article.title}`}
                className="relative block h-52 overflow-hidden"
              >
                <Image
                  src={article.image}
                  alt={article.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#061721]/70 to-transparent" />

                <span className="absolute left-4 top-4 rounded-md border border-white/20 bg-black/40 px-3 py-1.5 text-[10px] font-bold tracking-wider text-cyan-200 backdrop-blur-md">
                  {article.category}
                </span>
              </Link>

              {/* Content */}
              <div className="p-5">
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <BookOpen size={14} className="text-cyan-400" />
                    {article.date}
                  </span>

                  <span className="flex items-center gap-1.5">
                    <Clock3 size={14} className="text-cyan-400" />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold leading-snug text-white transition group-hover:text-cyan-300">
                  <Link href={article.href}>{article.title}</Link>
                </h3>

                <p className="mt-3 min-h-[126px] text-sm leading-7 text-slate-400">
                  {article.description}
                </p>

                <div className="mt-5 border-t border-white/10 pt-5">
                  <Link
                    href={article.href}
                    className="inline-flex items-center gap-2 text-sm font-bold text-cyan-300 transition hover:text-white"
                  >
                    Read Article
                    <ArrowUpRight
                      size={17}
                      className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 rounded-2xl border border-cyan-400/20 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 p-8 text-center md:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
            <BookOpen size={28} />
          </div>

          <h3 className="mt-5 text-2xl font-bold text-white md:text-3xl">
            Learn More About Modern Aquaculture
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300">
            Discover practical aquaculture information, system planning
            insights and technical guides to help you understand modern
            fish farming and water treatment technologies.
          </p>

          <Link
            href="/blog"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-7 py-3.5 text-sm font-bold text-[#03131d] transition hover:bg-white"
          >
            Explore Knowledge Hub
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
