"use client";

import { Monitor, XCircle, GraduationCap, Briefcase } from "lucide-react";

const personas = [
  {
    icon: Monitor,
    title: "Tech Professionals",
    description: "Enhance expertise, embrace emerging tech, and drive innovation within your organization.",
  },
  {
    icon: XCircle,
    title: "Non-Tech Professionals",
    description: "Adapt digitally, collaborate effectively in tech environments, and bridge the skill divide.",
  },
  {
    icon: GraduationCap,
    title: "Emerging Professionals",
    description: "Develop powerful skills for rapid career growth and establish a strong professional foundation.",
  },
  {
    icon: Briefcase,
    title: "Senior Professionals",
    description: "Strengthen leadership capabilities, enhance strategic decisions, and mentor the next generation.",
  },
];

export default function ValueProp() {
  return (
    <section className="bg-primary py-16 sm:py-20">
      <div className="container-main">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Who Should Join?
          </h2>
          <p className="mt-3 text-lg text-white/80">
            Strategic Skill Enhancement for Every Career Stage
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {personas.map((p) => (
            <div
              key={p.title}
              className="flex flex-col items-center rounded-xl bg-white/10 p-6 text-center backdrop-blur-sm transition-all hover:bg-white/20"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white/20 text-white">
                <p.icon size={26} strokeWidth={1.8} />
              </div>
              <h3 className="text-base font-bold text-white">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
