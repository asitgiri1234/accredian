"use client";

import SectionHeading from "./SectionHeading";

const stats = [
  {
    number: "10K+",
    label: "Professionals Trained",
    description: "For Exceptional Career Success",
  },
  {
    number: "200+",
    label: "Sessions Delivered",
    description: "With Unmatched Learning Excellence",
  },
  {
    number: "5K+",
    label: "Active Learners",
    description: "Engaged In Dynamic Courses",
  },
];

export default function TrackRecord() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container-main">
        <SectionHeading
          title="Our"
          highlight="Track Record"
          subtitle="The Numbers Behind Our Success"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center rounded-xl bg-primary-light/50 p-8 text-center transition-transform hover:-translate-y-1"
            >
              <span className="text-4xl font-extrabold text-primary sm:text-5xl">
                {stat.number}
              </span>
              <span className="mt-2 text-lg font-semibold text-text-dark">
                {stat.label}
              </span>
              <span className="mt-1 text-sm text-text-gray">
                {stat.description}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
