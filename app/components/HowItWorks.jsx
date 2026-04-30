"use client";

import SectionHeading from "./SectionHeading";
import { BarChart3, MessageSquare, Monitor } from "lucide-react";

const steps = [
  {
    number: "1",
    icon: BarChart3,
    title: "Skill Gap Analysis",
    description:
      "Assess team skill gaps and developmental needs through comprehensive diagnostics and benchmarking.",
  },
  {
    number: "2",
    icon: MessageSquare,
    title: "Customized Training Plan",
    description:
      "Create a tailored roadmap addressing organizational goals, timelines, and measurable KPIs.",
  },
  {
    number: "3",
    icon: Monitor,
    title: "Flexible Program Delivery",
    description:
      "Deliver adaptable programs aligned with industry and organizational needs through multiple modes.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-gradient-to-b from-primary-light/30 to-white py-16 sm:py-20"
    >
      <div className="container-main">
        <SectionHeading
          title="How We"
          highlight="Deliver Results"
          subtitle="A Structured Three-Step Approach to Skill Development"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {steps.map((step, idx) => (
            <div
              key={step.number}
              className="relative rounded-xl border-l-4 border-primary bg-white p-6 shadow-sm transition-all hover:shadow-md sm:p-8"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                  {step.number}
                </span>
                {idx < steps.length - 1 && (
                  <div className="hidden h-px flex-1 bg-border-light lg:block" />
                )}
              </div>

              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary-light text-primary">
                <step.icon size={22} strokeWidth={1.8} />
              </div>

              <h3 className="text-lg font-bold text-text-dark">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-gray">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
