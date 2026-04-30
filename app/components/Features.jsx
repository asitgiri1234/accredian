"use client";

import SectionHeading from "./SectionHeading";
import {
  Lightbulb,
  Brain,
  Users,
  BarChart3,
  Settings,
  Globe,
  Landmark,
} from "lucide-react";

const features = [
  {
    icon: Lightbulb,
    title: "Product & Innovation Hub",
    description:
      "Drive breakthrough product thinking with design thinking, agile methodologies, and innovation frameworks.",
  },
  {
    icon: Brain,
    title: "Gen-AI Mastery",
    description:
      "Equip your teams with practical AI skills to leverage generative AI for productivity and competitive advantage.",
  },
  {
    icon: Users,
    title: "Leadership Elevation",
    description:
      "Develop visionary leaders through strategic coaching, emotional intelligence, and decision-making programs.",
  },
  {
    icon: BarChart3,
    title: "Tech & Data Insights",
    description:
      "Build data-driven cultures with analytics, visualization, and data storytelling capabilities across teams.",
  },
  {
    icon: Settings,
    title: "Operations Excellence",
    description:
      "Streamline processes with Lean Six Sigma, supply chain optimization, and quality management training.",
  },
  {
    icon: Globe,
    title: "Digital Enterprise",
    description:
      "Accelerate digital transformation with cloud, cybersecurity, and modern enterprise architecture skills.",
  },
  {
    icon: Landmark,
    title: "Fintech Innovation Lab",
    description:
      "Master financial technologies, blockchain, digital payments, and regulatory compliance for modern finance.",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-white py-16 sm:py-20">
      <div className="container-main">
        <SectionHeading
          title="Our Domain"
          highlight="Expertise"
          subtitle="Specialized Programs Designed to Fuel Innovation"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="group flex flex-col items-center rounded-xl border border-border-light bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-primary/20 hover:shadow-md"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-light text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <f.icon size={26} strokeWidth={1.8} />
              </div>
              <h3 className="text-base font-bold text-text-dark">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-gray">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
