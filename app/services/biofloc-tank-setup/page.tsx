
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  Fish,
  Waves,
  Settings,
  ShieldCheck,
  Building2,
  Gauge,
  Wind,
  Leaf,
  Phone,
  MapPin,
  Calculator,
  Wrench,
  Activity,
  CircleHelp,
  ChevronDown,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Biofloc Tank Setup Company in India | ARK AQUATECH",
  description:
    "Looking for biofloc tank setup in India? ARK AQUATECH offers biofloc fish farming tank design, aeration planning, aquaculture infrastructure and commercial setup solutions.",
  keywords: [
    "biofloc tank setup company in India",
    "biofloc fish farming tank setup",
    "biofloc tank design",
    "commercial biofloc fish farming",
    "biofloc tank installation",
    "biofloc fish farming equipment",
    "biofloc farming setup cost",
    "biofloc fish farming system",
    "fish farming tank setup India",
    "biofloc aquaculture solutions",
  ],
  alternates: {
    canonical:
      "https://www.arkaquatech.com/services/biofloc-tank-setup",
  },
  openGraph: {
    title: "Biofloc Tank Setup Company in India | ARK AQUATECH",
    description:
      "Explore commercial biofloc tank design, fish farming infrastructure, aeration planning and aquaculture setup solutions across India.",
    url: "https://www.arkaquatech.com/services/biofloc-tank-setup",
    siteName: "ARK AQUATECH",
    type: "website",
  },
};

const services = [
  {
    icon: Fish,
    title: "Biofloc Fish Farming",
    description:
      "Explore biofloc fish farming systems designed around project capacity, fish species and farm requirements.",
  },
  {
    icon: Waves,
    title: "Biofloc Tank Design",
    description:
      "Plan suitable tank dimensions, configurations, drainage and layouts for your aquaculture project.",
  },
  {
    icon: Wind,
    title: "Aeration Planning",
    description:
      "Understand aeration requirements, oxygen management and equipment planning for biofloc tanks.",
  },
  {
    icon: Droplets,
    title: "Water Management",
    description:
      "Plan water quality monitoring, circulation and management for responsible fish farming operations.",
  },
  {
    icon: Settings,
    title: "Equipment Planning",
    description:
      "Identify suitable equipment and infrastructure according to your proposed farming capacity.",
  },
  {
    icon: Building2,
    title: "Commercial Farm Setup",
    description:
      "Explore infrastructure planning for small, medium and commercial aquaculture projects.",
  },
];

const advantages = [
  "Project-specific tank configuration",
  "Commercial aquaculture infrastructure planning",
  "Aeration and water management considerations",
  "Equipment selection guidance",
  "Farm layout and installation planning",
  "Project consultation and enquiry support",
];

const faqs = [
  {
    question: "What is a biofloc fish farming tank setup?",
    answer:
      "A biofloc tank setup is an aquaculture arrangement that uses tanks, aeration and managed microbial processes to support fish farming. The system requires suitable tank design, water management, aeration and regular monitoring.",
  },
  {
    question: "What is the cost of biofloc tank setup in India?",
    answer:
      "The cost depends on tank size, number of tanks, construction materials, aeration equipment, electrical infrastructure and installation requirements. Contact ARK AQUATECH with your project details for a customised quotation.",
  },
  {
    question: "Which equipment is required for biofloc fish farming?",
    answer:
      "Typical equipment may include biofloc tanks, aeration equipment, air blowers, plumbing, drainage arrangements and water quality testing instruments. Final equipment requirements depend on tank capacity and project design.",
  },
  {
    question: "How many fish can be raised in a biofloc tank?",
    answer:
      "The stocking capacity depends on tank volume, fish species, fish size, dissolved oxygen, filtration and water quality management. Stocking density should be determined through a suitable technical plan.",
  },
  {
    question: "Which tank design is suitable for biofloc fish farming?",
    answer:
      "Circular tanks are commonly considered for biofloc farming because of their water circulation characteristics. The appropriate design depends on the farm layout, capacity, construction material and operational requirements.",
  },
  {
    question: "Does ARK AQUATECH provide biofloc setup solutions across India?",
    answer:
      "ARK AQUATECH targets aquaculture customers and projects across India. Contact the company to confirm service availability, project location coverage and your specific infrastructure requirements.",
  },
  {
    question: "Can I start a commercial biofloc fish farming project?",
    answer:
      "Yes, commercial biofloc projects can be planned according to land availability, water resources, fish species, tank capacity, equipment and operational requirements. A technical assessment should be completed before starting the project.",
  },
  {
    question: "How can I get a biofloc tank setup quotation?",
    answer:
      "Contact ARK AQUATECH through the website contact page. Share your location, proposed tank dimensions, number of tanks and project capacity to discuss the required infrastructure and quotation.",
  },
];

const serviceAreas = [
  "Andhra Pradesh",
  "Telangana",
  "Karnataka",
  "Tamil Nadu",
  "Kerala",
  "Maharashtra",
  "Gujarat",
  "Odisha",
  "West Bengal",
  "Uttar Pradesh",
  "Madhya Pradesh",
  "Rajasthan",
  "Punjab",
  "Haryana",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id":
        "https://www.arkaquatech.com/services/biofloc-tank-setup#service",
      name: "Biofloc Tank Setup Solutions",
      serviceType: "Biofloc Fish Farming Tank Setup",
      description:
        "Biofloc tank design, aeration planning, fish farming infrastructure and aquaculture setup solutions.",
      url:
        "https://www.arkaquatech.com/services/biofloc-tank-setup",
      provider: {
        "@type": "Organization",
        name: "ARK AQUATECH",
        url: "https://www.arkaquatech.com/",
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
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
          name: "Biofloc Tank Setup",
          item:
            "https://www.arkaquatech.com/services/biofloc-tank-setup",
        },
      ],
    },
  ],
};

export default function BioflocTankSetupPage() {
  return (
    <main className="overflow-hidden bg-white text-[#10243A]">

      {/* STRUCTURED DATA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-[#071B30] px-5 pb-24 pt-36 text-white md:pb-32 md:pt-44">

        <div className="absolute -right-32 -top-20 -z-10 h-[450px] w-[450px] rounded-full bg-blue-500/20 blur-[120px]" />
        <div className="absolute -bottom-40 -left-20 -z-10 h-[400px] w-[400px] rounded-full bg-cyan-400/10 blur-[100px]" />

        <div className="absolute inset-0 -z-10 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />

        <div className="mx-auto max-w-7xl">

          {/* BREADCRUMB */}
          <nav
            aria-label="Breadcrumb"
            className="mb-9 flex flex-wrap items-center gap-2 text-sm text-blue-200"
          >
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link href="/services" className="hover:text-white">
              Services
            </Link>
            <span>/</span>
            <span className="text-white">
              Biofloc Tank Setup
            </span>
          </nav>

          <div className="max-w-4xl">

            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-5 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-300">
              <span className="h-2 w-2 rounded-full bg-cyan-300" />
              ARK AQUATECH | AQUACULTURE SOLUTIONS
            </span>

            <h1 className="mt-8 text-4xl font-black leading-[1.15] tracking-tight sm:text-5xl md:text-6xl lg:text-[68px]">
              Biofloc Tank Setup & Fish Farming Solutions in India
            </h1>

            <p className="mt-7 max-w-3xl text-base leading-8 text-blue-100 sm:text-lg">
              Explore commercial biofloc fish farming tank design,
              aeration planning, aquaculture infrastructure and
              project setup solutions with ARK AQUATECH.
            </p>

            <p className="mt-5 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">
              Planning a new fish farming project? Discover suitable
              biofloc tank configurations, equipment requirements,
              water management considerations and infrastructure
              solutions based on your project capacity.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">

              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#0A6EBD] to-[#15176B] px-8 py-4 text-sm font-bold text-white shadow-xl shadow-blue-900/30 transition duration-300 hover:-translate-y-1"
              >
                Get Free Project Quote
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-8 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Explore Our Projects
              </Link>

            </div>

            <div className="mt-12 flex flex-wrap gap-5 text-xs font-semibold text-blue-100">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-cyan-300" />
                Tank Design Planning
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-cyan-300" />
                Aeration Solutions
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-cyan-300" />
                India-wide Enquiries
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div>
            <span className="text-xs font-black uppercase tracking-[0.2em] text-[#0A6EBD]">
              ABOUT BIOFLOC AQUACULTURE
            </span>

            <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight md:text-4xl lg:text-5xl">
              Plan Your Biofloc Fish Farming Project with the Right Infrastructure
            </h2>

            <p className="mt-7 leading-8 text-slate-600">
              Biofloc fish farming is an aquaculture method that
              uses microbial communities and controlled water
              management to support fish production. Proper
              infrastructure planning plays an important role in
              maintaining suitable conditions for fish growth.
            </p>

            <p className="mt-5 leading-8 text-slate-600">
              ARK AQUATECH helps customers explore biofloc tank
              setup requirements, tank dimensions, aeration
              planning, water management and supporting equipment
              for different aquaculture projects.
            </p>

            <p className="mt-5 leading-8 text-slate-600">
              Whether you are planning a new farming facility or
              expanding an existing project, the setup should be
              designed around your land, water availability,
              fish species and proposed production capacity.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 font-bold text-[#0A6EBD] hover:gap-4"
            >
              Discuss Your Project
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative">

            <div className="absolute -inset-5 rounded-[35px] bg-gradient-to-br from-blue-100 to-cyan-50" />

            <div className="relative rounded-[28px] border border-slate-200 bg-white p-8 shadow-xl">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-[#0A6EBD]">
                <Fish size={34} />
              </div>

              <h3 className="mt-7 text-2xl font-black">
                Biofloc Project Planning
              </h3>

              <p className="mt-4 leading-8 text-slate-500">
                A well-planned fish farming project brings
                together tank design, aeration, water management
                and suitable equipment.
              </p>

              <div className="mt-8 space-y-4">

                {[
                  "Tank capacity and dimensions",
                  "Aeration and oxygen requirements",
                  "Water circulation and drainage",
                  "Equipment and installation planning",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                    <span className="text-sm font-semibold text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-slate-50 px-5 py-20 md:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-3xl text-center">

            <span className="text-xs font-black uppercase tracking-[0.2em] text-[#0A6EBD]">
              OUR CAPABILITIES
            </span>

            <h2 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">
              Biofloc Fish Farming Setup Services
            </h2>

            <p className="mt-5 leading-8 text-slate-500">
              Explore the important infrastructure and planning
              requirements involved in developing a biofloc
              fish farming project.
            </p>

          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="group rounded-[24px] border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
                >

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#0A6EBD] transition group-hover:bg-[#0A6EBD] group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <span className="mt-7 block text-xs font-bold tracking-widest text-blue-400">
                    0{index + 1}
                  </span>

                  <h3 className="mt-2 text-xl font-black">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-500">
                    {service.description}
                  </p>

                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* TANK DESIGN */}
      <section className="px-5 py-20 md:py-28">

        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div className="rounded-[30px] bg-[#071B30] p-8 text-white md:p-12">

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
              TANK DESIGN & INFRASTRUCTURE
            </span>

            <h2 className="mt-5 text-3xl font-black leading-tight md:text-4xl">
              Commercial Biofloc Tank Design and Planning
            </h2>

            <p className="mt-6 leading-8 text-slate-300">
              Biofloc tank design should consider water volume,
              fish species, tank dimensions, construction materials
              and the intended farming capacity.
            </p>

            <div className="mt-9 space-y-5">

              {[
                "Circular tank configurations",
                "Tank capacity and dimensions",
                "Drainage and water outlet planning",
                "Tank material selection",
                "Farm layout and accessibility",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-cyan-300" />
                  <span className="text-sm leading-7 text-blue-100">
                    {item}
                  </span>
                </div>
              ))}

            </div>

            <Link
              href="/contact"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#071B30] transition hover:bg-cyan-100"
            >
              Enquire About Tank Setup
              <ArrowRight size={17} />
            </Link>

          </div>

          <div className="space-y-7">

            <div>
              <span className="text-xs font-black uppercase tracking-[0.2em] text-[#0A6EBD]">
                PROJECT REQUIREMENTS
              </span>

              <h2 className="mt-4 text-3xl font-black leading-tight md:text-4xl">
                Choosing the Right Biofloc Tank Configuration
              </h2>
            </div>

            <p className="leading-8 text-slate-600">
              The appropriate tank configuration depends on
              project size, available land, fish species, water
              resources and farm operating requirements.
              Circular tank systems are commonly considered
              for their water circulation characteristics.
            </p>

            <p className="leading-8 text-slate-600">
              A suitable layout should provide convenient
              access to tanks, aeration equipment, water
              testing areas, drainage and maintenance points.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">

              {[
                { icon: Gauge, title: "Tank Capacity" },
                { icon: Droplets, title: "Water Management" },
                { icon: Wind, title: "Aeration Planning" },
                { icon: Wrench, title: "Installation Needs" },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 p-4"
                  >
                    <Icon className="h-6 w-6 text-[#0A6EBD]" />
                    <span className="text-sm font-bold">
                      {item.title}
                    </span>
                  </div>
                );
              })}

            </div>

          </div>

        </div>
      </section>

      {/* AERATION */}
      <section className="bg-slate-50 px-5 py-20 md:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-3xl text-center">

            <span className="text-xs font-black uppercase tracking-[0.2em] text-[#0A6EBD]">
              WATER MANAGEMENT
            </span>

            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              Biofloc Aeration and Water Quality Management
            </h2>

            <p className="mt-5 leading-8 text-slate-500">
              Aeration and regular water monitoring are
              important considerations when planning
              a biofloc fish farming system.
            </p>

          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">

            {[
              {
                icon: Wind,
                title: "Aeration Systems",
                description:
                  "Plan suitable air blowers, diffusers and air distribution based on tank volume and oxygen requirements.",
              },
              {
                icon: Activity,
                title: "Water Quality Monitoring",
                description:
                  "Monitor important parameters such as dissolved oxygen, pH, ammonia, nitrite and alkalinity.",
              },
              {
                icon: Droplets,
                title: "Water Circulation",
                description:
                  "Consider circulation, drainage and water management arrangements suitable for the farming system.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-slate-200 bg-white p-8"
                >
                  <Icon className="h-9 w-9 text-[#0A6EBD]" />

                  <h3 className="mt-6 text-xl font-black">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* EQUIPMENT */}
      <section className="px-5 py-20 md:py-28">

        <div className="mx-auto max-w-6xl">

          <div className="max-w-3xl">

            <span className="text-xs font-black uppercase tracking-[0.2em] text-[#0A6EBD]">
              FARM INFRASTRUCTURE
            </span>

            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              Biofloc Fish Farming Equipment and Requirements
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              The equipment required for a biofloc fish farming
              project depends on tank capacity, fish species,
              stocking density and operating conditions.
            </p>

          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">

            {[
              "Biofloc fish farming tanks",
              "Air blowers and aeration equipment",
              "Air diffusers and piping",
              "Water quality testing instruments",
              "Water pumps and plumbing",
              "Drainage arrangements",
              "Electrical and backup systems",
              "Farm maintenance equipment",
            ].map((item, index) => (

              <div
                key={item}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5 transition hover:border-blue-300 hover:shadow-md"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-black text-[#0A6EBD]">
                  {index + 1}
                </div>

                <span className="text-sm font-bold text-slate-700">
                  {item}
                </span>

              </div>

            ))}

          </div>

        </div>
      </section>

      {/* COST */}
      <section className="bg-[#071B30] px-5 py-20 text-white md:py-28">

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div>

            <span className="text-xs font-black uppercase tracking-[0.2em] text-cyan-300">
              PROJECT ESTIMATION
            </span>

            <h2 className="mt-5 text-3xl font-black leading-tight md:text-5xl">
              Biofloc Fish Farming Setup Cost in India
            </h2>

            <p className="mt-6 leading-8 text-slate-300">
              The cost of setting up a biofloc fish farming
              project depends on the scale of the farm,
              number of tanks, construction materials,
              aeration equipment and supporting infrastructure.
            </p>

            <p className="mt-5 leading-8 text-slate-300">
              Small farming projects and commercial installations
              require different designs and equipment.
              A customised project estimate should be prepared
              after understanding the actual requirements.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#0A6EBD] to-[#15176B] px-8 py-4 text-sm font-bold text-white transition hover:-translate-y-1"
            >
              Request Project Cost
              <ArrowRight size={17} />
            </Link>

          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/[0.06] p-8 md:p-10">

            <Calculator className="h-10 w-10 text-cyan-300" />

            <h3 className="mt-6 text-2xl font-black">
              Factors Affecting Project Cost
            </h3>

            <div className="mt-8 space-y-5">

              {[
                "Number and size of biofloc tanks",
                "Tank construction material",
                "Aeration equipment capacity",
                "Water management infrastructure",
                "Electrical and installation work",
                "Project location and transportation",
              ].map((item) => (
                <div key={item} className="flex gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-cyan-300" />
                  <span className="text-sm leading-7 text-slate-200">
                    {item}
                  </span>
                </div>
              ))}

            </div>

          </div>

        </div>
      </section>

      {/* WHY ARK AQUATECH */}
      <section className="px-5 py-20 md:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-3xl text-center">

            <span className="text-xs font-black uppercase tracking-[0.2em] text-[#0A6EBD]">
              WHY ARK AQUATECH
            </span>

            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              Your Aquaculture Project Planning Partner
            </h2>

            <p className="mt-5 leading-8 text-slate-500">
              Explore aquaculture infrastructure and setup
              requirements with a project-focused approach.
            </p>

          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {advantages.map((item) => (
              <div
                key={item}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 p-6"
              >
                <ShieldCheck className="h-6 w-6 shrink-0 text-emerald-600" />
                <span className="text-sm font-bold leading-7 text-slate-700">
                  {item}
                </span>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* INDIA TARGETING */}
      <section className="bg-slate-50 px-5 py-20">

        <div className="mx-auto max-w-6xl">

          <div className="text-center">

            <MapPin className="mx-auto h-9 w-9 text-[#0A6EBD]" />

            <h2 className="mt-5 text-3xl font-black md:text-4xl">
              Biofloc Fish Farming Solutions Across India
            </h2>

            <p className="mx-auto mt-5 max-w-3xl leading-8 text-slate-500">
              ARK AQUATECH targets customers and aquaculture
              projects across India. Contact our team to
              confirm service availability for your location.
            </p>

          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">

            {serviceAreas.map((area) => (
              <span
                key={area}
                className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 shadow-sm"
              >
                {area}
              </span>
            ))}

          </div>

          <p className="mt-8 text-center text-xs leading-6 text-slate-400">
            Service availability should be confirmed with ARK AQUATECH
            for each project location.
          </p>

        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 py-20 md:py-28">

        <div className="mx-auto max-w-4xl">

          <div className="text-center">

            <span className="text-xs font-black uppercase tracking-[0.2em] text-[#0A6EBD]">
              FAQ
            </span>

            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              Biofloc Tank Setup – Frequently Asked Questions
            </h2>

            <p className="mt-5 leading-8 text-slate-500">
              Find answers to common questions about biofloc
              tank design, equipment, setup cost and fish farming.
            </p>

          </div>

          <div className="mt-12 space-y-4">

            {faqs.map((faq, index) => (

              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 sm:p-6"
              >

                <summary className="flex cursor-pointer list-none items-center justify-between gap-4">

                  <span className="flex items-center gap-3 text-sm font-bold leading-7 text-[#10243A] sm:text-base">

                    <span className="text-xs font-black text-[#0A6EBD]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {faq.question}

                  </span>

                  <ChevronDown className="h-5 w-5 shrink-0 text-[#0A6EBD] transition group-open:rotate-180" />

                </summary>

                <p className="mt-5 border-t border-slate-100 pt-5 text-sm leading-8 text-slate-500">
                  {faq.answer}
                </p>

              </details>

            ))}

          </div>

        </div>
      </section>

      {/* INTERNAL LINKING */}
      <section className="bg-slate-50 px-5 py-20">

        <div className="mx-auto max-w-6xl">

          <div className="text-center">

            <h2 className="text-3xl font-black md:text-4xl">
              Explore More Aquaculture Services
            </h2>

            <p className="mt-4 text-slate-500">
              Discover more engineering and aquaculture solutions
              from ARK AQUATECH.
            </p>

          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {[
              {
                title: "Biofloc Fish Farming",
                href: "/services/biofloc-fish-farming",
                description:
                  "Explore biofloc fish farming systems and solutions.",
              },
              {
                title: "RAS Aquaculture Systems",
                href: "/services/ras-aquaculture-systems",
                description:
                  "Explore recirculating aquaculture technology.",
              },
              {
                title: "RAS System Design",
                href: "/services/ras-system-design",
                description:
                  "Learn about RAS engineering and system planning.",
              },
              {
                title: "Industrial Water Treatment",
                href: "/services/industrial-water-treatment-solutions",
                description:
                  "Explore industrial water treatment solutions.",
              },
              {
                title: "Shrimp Farming Setup",
                href: "/services/shrimp-farming-setup",
                description:
                  "Discover shrimp farming infrastructure solutions.",
              },
              {
                title: "Hatchery Design Solutions",
                href: "/services/hatchery-design-solutions",
                description:
                  "Explore fish hatchery design and planning.",
              },
            ].map((item) => (

              <Link
                key={item.href}
                href={item.href}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
              >

                <h3 className="font-black text-[#10243A]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>

                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#0A6EBD]">
                  Explore Service
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>

              </Link>

            ))}

          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-20 md:py-28">

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-gradient-to-br from-[#071B30] via-[#0A3970] to-[#15176B] px-7 py-16 text-center text-white md:px-16 md:py-24">

          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-300/10 blur-[80px]" />

          <div className="relative">

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
              START YOUR AQUACULTURE PROJECT
            </span>

            <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-black leading-tight md:text-5xl">
              Looking for Biofloc Tank Setup Solutions in India?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-blue-100">
              Discuss your fish farming requirements, proposed
              tank capacity and project location with ARK AQUATECH.
              Connect with our team to explore suitable solutions.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-black text-[#071B30] transition hover:-translate-y-1 hover:bg-cyan-100"
              >
                Contact Our Team
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                View All Services
              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
