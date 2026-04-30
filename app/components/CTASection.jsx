"use client";

import { Headphones, ArrowRight } from "lucide-react";

export default function CTASection({ onContact }) {
  return (
    <section id="cta" className="bg-primary py-16 sm:py-20">
      <div className="container-main">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 text-white">
            <Headphones size={32} />
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Want to Learn More About Our Training Solutions?
          </h2>

          <p className="mt-3 max-w-xl text-lg text-white/80">
            Get Expert Guidance for Your Team&apos;s Success!
          </p>

          <button
            onClick={onContact}
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-8 py-3.5 text-sm font-semibold text-primary shadow-lg transition-all hover:bg-gray-100 hover:shadow-xl"
          >
            Contact Us
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
