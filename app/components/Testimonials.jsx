"use client";

import SectionHeading from "./SectionHeading";
import { Quote } from "lucide-react";

const testimonials = [
  {
    company: "ADP",
    quote:
      "We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process.",
    author: "Head of L&D",
    role: "Enterprise Division",
  },
  {
    company: "Bayer",
    quote:
      "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way.",
    author: "Director of Training",
    role: "Global Operations",
  },
  {
    company: "Reliance",
    quote:
      "Choosing Accredian for the learning & development of our employees was a beneficial decision. The value derived from the course is immense & their support team is always there to help our employees.",
    author: "VP of People",
    role: "Corporate HR",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-gray-50/50 py-16 sm:py-20">
      <div className="container-main">
        <SectionHeading
          title="Testimonials from"
          highlight="Our Partners"
          subtitle="What Our Clients Are Saying"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.company}
              className="flex flex-col rounded-xl bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md sm:p-8"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-bold tracking-wider text-primary uppercase">
                  {t.company}
                </span>
                <Quote className="text-primary-light" size={24} />
              </div>

              <p className="flex-1 text-sm leading-relaxed text-text-gray">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="mt-6 border-t border-border-light pt-4">
                <p className="text-sm font-semibold text-text-dark">
                  {t.author}
                </p>
                <p className="text-xs text-text-muted">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
