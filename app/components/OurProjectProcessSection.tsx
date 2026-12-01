
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ClipboardList,
  MapPin,
  DraftingCompass,
  Wrench,
  Settings,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Project Consultation",
    subtitle: "Understand Your Vision",
    description:
      "We begin by understanding your aquaculture or water treatment project requirements, business objectives, fish species, production targets and expectations.",
    points: [
      "Understand project objectives",
      "Discuss production requirements",
      "Identify the proposed solution",
    ],
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Site Assessment",
    subtitle: "Evaluate Project Conditions",
    description:
      "Review important site conditions such as available space, water source, power availability, infrastructure and other project-specific requirements.",
    points: [
      "Review available project space",
      "Understand water requirements",
      "Evaluate infrastructure needs",
    ],
    icon: MapPin,
  },
  {
    number: "03",
    title: "System Design",
    subtitle: "Plan the Right Solution",
    description:
      "Develop a project-specific system plan covering tanks, filtration, water circulation, aeration, equipment selection and technical requirements.",
    points: [
      "Plan system configuration",
      "Identify equipment requirements",
      "Review technical specifications",
    ],
    icon: DraftingCompass,
  },
  {
    number: "04",
    title: "Installation & Integration",
    subtitle: "Bring the System Together",
    description:
      "Coordinate the installation and integration requirements for the proposed aquaculture or water treatment infrastructure and equipment.",
    points: [
      "Coordinate equipment setup",
      "Review system connections",
      "Check installation requirements",
    ],
    icon: Wrench,
  },
  {
    number: "05",
    title: "Commissioning & Support",
    subtitle: "Prepare for Operation",
    description:
      "Review system operation, equipment performance, monitoring requirements and operational support needs before moving into regular use.",
    points: [
      "Review system operation",
      "Check monitoring requirements",
      "Discuss maintenance needs",
    ],
    icon: Settings,
  },
];

export default function OurProjectProcessSection() {
  const [activeStep, setActiveStep] = useState(0);

  const current = steps[activeStep];
  const Icon = current.icon;

  const previousStep = () => {
    setActiveStep((prev) => Math.max(0, prev - 1));
  };

  const nextStep = () => {
    setActiveStep((prev) => Math.min(steps.length - 1, prev + 1));
  };

  return (
    <section
      aria-labelledby="project-process-heading"
      className="relative overflow-hidden bg-[#03131d] px-5 py-20 md:px-8 md:py-28"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
            How We Work
          </span>

          <h2
            id="project-process-heading"
            className="mt-6 text-3xl font-bold leading-tight text-white md:text-5xl"
          >
            Our Aquaculture Project
            <span className="block text-cyan-400">
              Planning & Execution Process
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-slate-300 md:text-base">
            Every aquaculture project has different technical and operational
            requirements. Our project approach focuses on understanding
            customer needs, planning suitable systems and coordinating
            project implementation.
          </p>
        </div>

        {/* Timeline navigation */}
        <div className="relative mt-16">
          {/* Progress line */}
          <div className="absolute left-[10%] right-[10%] top-7 hidden h-px bg-white/10 md:block" />

          <div
            className="absolute left-[10%] top-7 hidden h-px bg-cyan-400 transition-all duration-500 md:block"
            style={{
              width: `${(activeStep / (steps.length - 1)) * 80}%`,
            }}
          />

          <div className="relative grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 md:gap-3">
            {steps.map((step, index) => {
              const StepIcon = step.icon;
              const isActive = activeStep === index;
              const isCompleted = index < activeStep;

              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  aria-pressed={isActive}
                  className="group flex flex-col items-center text-center"
                >
                  <span
                    className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border transition duration-300 ${
                      isActive
                        ? "scale-110 border-cyan-300 bg-cyan-400 text-[#03131d] shadow-[0_0_30px_rgba(34,211,238,0.3)]"
                        : isCompleted
                          ? "border-cyan-400/40 bg-cyan-400/15 text-cyan-300"
                          : "border-white/10 bg-[#0b2533] text-slate-400 group-hover:border-cyan-400/50 group-hover:text-cyan-300"
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 size={24} />
                    ) : (
                      <StepIcon size={24} />
                    )}
                  </span>

                  <span
                    className={`mt-4 text-xs font-bold uppercase tracking-wider ${
                      isActive ? "text-cyan-300" : "text-slate-400"
                    }`}
                  >
                    STEP {step.number}
                  </span>

                  <span
                    className={`mt-2 text-sm font-semibold ${
                      isActive ? "text-white" : "text-slate-400"
                    }`}
                  >
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active step detail */}
        <div className="mt-14 grid overflow-hidden rounded-3xl border border-white/10 bg-[#0a202d] lg:grid-cols-2">
          {/* Left panel */}
          <div className="relative flex min-h-[330px] flex-col justify-center overflow-hidden bg-gradient-to-br from-[#0c3545] to-[#071923] p-8 md:p-12">
            <div className="absolute -right-10 -top-10 h-60 w-60 rounded-full border border-cyan-400/10" />
            <div className="absolute -right-3 -top-3 h-48 w-48 rounded-full border border-cyan-400/10" />

            <div className="relative">
              <span className="text-7xl font-bold text-cyan-400/20 md:text-8xl">
                {current.number}
              </span>

              <div className="mt-5 inline-flex rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-4 text-cyan-300">
                <Icon size={35} />
              </div>

              <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                {current.subtitle}
              </p>

              <h3 className="mt-3 text-3xl font-bold text-white md:text-4xl">
                {current.title}
              </h3>
            </div>
          </div>

          {/* Right panel */}
          <div className="flex flex-col justify-center p-8 md:p-12">
            <p className="text-sm leading-8 text-slate-300 md:text-base">
              {current.description}
            </p>

            <div className="mt-8 space-y-4">
              {current.points.map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-cyan-400"
                  />
                  <span className="text-sm text-slate-200">{point}</span>
                </div>
              ))}
            </div>

            {/* Step controls */}
            <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-7">
              <span className="text-sm text-slate-400">
                Step {activeStep + 1} of {steps.length}
              </span>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={previousStep}
                  disabled={activeStep === 0}
                  aria-label="Previous project step"
                  className="rounded-xl border border-white/10 p-3 text-white transition hover:border-cyan-400 hover:text-cyan-300 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  type="button"
                  onClick={nextStep}
                  disabled={activeStep === steps.length - 1}
                  aria-label="Next project step"
                  className="rounded-xl bg-cyan-400 p-3 text-[#03131d] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <h3 className="text-2xl font-bold text-white md:text-3xl">
            Ready to Plan Your Aquaculture Project?
          </h3>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400">
            Share your project requirements and explore suitable Biofloc,
            RAS or water treatment solutions with ARK AQUATECH.
          </p>

          <Link
            href="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-7 py-3.5 text-sm font-bold text-[#03131d] transition hover:bg-white"
          >
            Start Your Project
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
