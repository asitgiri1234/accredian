"use client";

import SectionHeading from "./SectionHeading";

const partners = [
  { name: "Reliance Industries", initials: "RI" },
  { name: "HCL Technologies", initials: "HCL" },
  { name: "IBM", initials: "IBM" },
  { name: "CRIF", initials: "CRIF" },
  { name: "ADP", initials: "ADP" },
  { name: "Bayer", initials: "BAYER" },
];

export default function LogoCloud() {
  return (
    <section className="border-y border-border-light bg-gray-50/50 py-14 sm:py-16">
      <div className="container-main">
        <SectionHeading
          title="Our Proven"
          highlight="Partnerships"
          subtitle="Successful Collaborations With the Industry's Best"
        />

        <div className="mt-10 flex flex-wrap items-center justify-center gap-8 sm:gap-12">
          {partners.map((p) => (
            <div
              key={p.name}
              className="flex h-14 items-center justify-center rounded-lg bg-white px-6 shadow-sm transition-all hover:shadow-md"
              title={p.name}
            >
              <span className="text-lg font-bold tracking-wider text-gray-400">
                {p.initials}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
