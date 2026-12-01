
import Link from "next/link";

type FAQ = {
  question: string;
  answer: string;
};

type ServiceLandingPageProps = {
  title: string;
  subtitle: string;
  description: string;
  keywords: string[];
  benefits: string[];
  sections: {
    heading: string;
    content: string;
    points?: string[];
  }[];
  faqs: FAQ[];
  relatedLinks: {
    title: string;
    href: string;
  }[];
};

export default function ServiceLandingPage({
  title,
  subtitle,
  description,
  benefits,
  sections,
  faqs,
  relatedLinks,
}: ServiceLandingPageProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: title,
    description,
    provider: {
      "@type": "Organization",
      name: "ARK AQUATECH",
      url: "https://www.arkaquatech.com/",
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    url:
      typeof window === "undefined"
        ? undefined
        : window.location.href,
  };

  return (
    <main className="min-h-screen bg-white text-[#10243A]">

      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#071B30] px-5 py-24 text-white md:py-32">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-500/20 blur-[100px]" />
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          <nav className="mb-8 text-sm text-blue-200">
            <Link href="/">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/services">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{title}</span>
          </nav>

          <div className="max-w-4xl">
            <span className="mb-5 inline-flex rounded-full border border-cyan-300/30 bg-cyan-300/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
              ARK AQUATECH | India
            </span>

            <h1 className="text-4xl font-black leading-tight tracking-tight md:text-6xl">
              {title}
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-blue-100 md:text-xl">
              {subtitle}
            </p>

            <p className="mt-5 max-w-3xl leading-8 text-slate-300">
              {description}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-gradient-to-r from-[#0A6EBD] to-[#15176B] px-8 py-4 font-bold text-white shadow-xl transition hover:-translate-y-1"
              >
                Get Free Quote →
              </Link>

              <Link
                href="/projects"
                className="rounded-full border border-white/30 px-8 py-4 font-bold text-white transition hover:bg-white/10"
              >
                View Our Projects
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 font-black text-[#0A6EBD]">
                  0{index + 1}
                </div>
                <h2 className="font-bold leading-7">{benefit}</h2>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE CONTENT */}
      {sections.map((section, index) => (
        <section
          key={section.heading}
          className={`px-5 py-16 ${
            index % 2 === 0 ? "bg-slate-50" : "bg-white"
          }`}
        >
          <div className="mx-auto max-w-5xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0A6EBD]">
              ARK AQUATECH
            </span>

            <h2 className="mt-3 text-3xl font-black leading-tight md:text-4xl">
              {section.heading}
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600">
              {section.content}
            </p>

            {section.points && (
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {section.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm font-medium leading-6"
                  >
                    <span className="text-lg font-black text-emerald-600">
                      ✓
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}

      {/* INDIA SERVICE AREA */}
      <section className="bg-[#071B30] px-5 py-16 text-white">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-black md:text-4xl">
            Aquaculture Solutions Across India
          </h2>

          <p className="mx-auto mt-5 max-w-3xl leading-8 text-slate-300">
            ARK AQUATECH targets customers and aquaculture projects
            across India. Contact our team to discuss your project
            location, requirements and service availability.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex rounded-full bg-white px-8 py-4 font-bold text-[#071B30] transition hover:bg-cyan-100"
          >
            Discuss Your Project →
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-3xl font-black md:text-4xl">
            Frequently Asked Questions
          </h2>

          <div className="mt-10 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-white p-5"
              >
                <summary className="cursor-pointer list-none font-bold leading-7">
                  {faq.question}
                  <span className="float-right text-[#0A6EBD] group-open:rotate-180">
                    ↓
                  </span>
                </summary>

                <p className="mt-4 leading-8 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* INTERNAL LINKS */}
      <section className="bg-slate-50 px-5 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-black">
            Explore More ARK AQUATECH Services
          </h2>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl border border-slate-200 bg-white p-5 font-bold transition hover:border-blue-400 hover:text-[#0A6EBD]"
              >
                {link.title} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-5xl rounded-[30px] bg-gradient-to-r from-[#0A6EBD] to-[#15176B] p-8 text-center text-white md:p-14">
          <h2 className="text-3xl font-black md:text-4xl">
            Planning Your Next Aquaculture Project?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
            Connect with ARK AQUATECH to discuss your project
            requirements and explore suitable aquaculture solutions.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex rounded-full bg-white px-8 py-4 font-bold text-[#071B30] transition hover:scale-105"
          >
            Contact ARK AQUATECH →
          </Link>
        </div>
      </section>
    </main>
  );
}
