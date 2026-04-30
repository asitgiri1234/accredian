"use client";

import { CheckCircle, ArrowRight } from "lucide-react";

const benefits = [
  "Tailored Solutions",
  "Industry Insights",
  "Expert Guidance",
];

export default function Hero({ onEnquire }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-light/40 via-white to-white">
      <div className="container-main grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
        <div className="flex flex-col gap-6">
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-text-dark sm:text-5xl lg:text-[3.4rem]">
            Next-Gen{" "}
            <span className="text-primary">Expertise</span> For Your{" "}
            <span className="text-primary">Enterprise</span>
          </h1>

          <p className="max-w-lg text-lg text-text-gray">
            Cultivate high-performance teams through expert learning. Our
            corporate training programs are designed to drive measurable
            business outcomes.
          </p>

          <div className="flex flex-wrap gap-3">
            {benefits.map((b) => (
              <span
                key={b}
                className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-sm font-medium text-green-700"
              >
                <CheckCircle size={14} className="text-green-600" />
                {b}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={onEnquire}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary-dark hover:shadow-xl"
            >
              Enquire Now
              <ArrowRight size={16} />
            </button>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-lg border border-border-light px-6 py-3 text-sm font-medium text-text-dark transition-colors hover:bg-gray-50"
            >
              Explore Programs
            </a>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-xl">
            {/* Decorative blobs */}
            <div className="absolute -left-8 -top-8 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute -bottom-8 -right-8 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />

            {/* Main illustration */}
            <svg
              viewBox="0 0 520 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="relative z-10 w-full drop-shadow-xl"
            >
              {/* Background card */}
              <rect x="20" y="20" width="480" height="360" rx="20" fill="white" />
              <rect x="20" y="20" width="480" height="360" rx="20" stroke="#E8F0FF" strokeWidth="2" />

              {/* Header bar */}
              <rect x="20" y="20" width="480" height="50" rx="20" fill="#1A73E8" />
              <rect x="20" y="40" width="480" height="30" fill="#1A73E8" />
              <circle cx="55" cy="45" r="8" fill="white" opacity="0.3" />
              <circle cx="80" cy="45" r="8" fill="white" opacity="0.3" />
              <circle cx="105" cy="45" r="8" fill="white" opacity="0.3" />
              <rect x="320" y="41" width="120" height="8" rx="4" fill="white" opacity="0.3" />

              {/* Person 1 - left */}
              <circle cx="120" cy="140" r="28" fill="#DBEAFE" />
              <circle cx="120" cy="130" r="12" fill="#1A73E8" />
              <path d="M95 155 Q120 175 145 155" stroke="#1A73E8" strokeWidth="16" strokeLinecap="round" />
              <rect x="80" y="180" width="80" height="60" rx="8" fill="#1A73E8" opacity="0.1" />
              <rect x="90" y="195" width="60" height="6" rx="3" fill="#1A73E8" opacity="0.3" />
              <rect x="90" y="208" width="40" height="6" rx="3" fill="#1A73E8" opacity="0.3" />
              <rect x="90" y="221" width="50" height="6" rx="3" fill="#1A73E8" opacity="0.3" />

              {/* Person 2 - right */}
              <circle cx="380" cy="140" r="28" fill="#DBEAFE" />
              <circle cx="380" cy="130" r="12" fill="#1A73E8" />
              <path d="M355 155 Q380 175 405 155" stroke="#1A73E8" strokeWidth="16" strokeLinecap="round" />
              <rect x="340" y="180" width="80" height="60" rx="8" fill="#1A73E8" opacity="0.1" />
              <rect x="350" y="195" width="60" height="6" rx="3" fill="#1A73E8" opacity="0.3" />
              <rect x="350" y="208" width="40" height="6" rx="3" fill="#1A73E8" opacity="0.3" />
              <rect x="350" y="221" width="50" height="6" rx="3" fill="#1A73E8" opacity="0.3" />

              {/* Laptop / screen in center */}
              <rect x="180" y="160" width="140" height="90" rx="10" fill="#1E3A5F" />
              <rect x="190" y="170" width="120" height="70" rx="6" fill="#0F172A" />
              {/* Chart on screen */}
              <rect x="200" y="200" width="30" height="30" rx="2" fill="#1A73E8" />
              <rect x="235" y="185" width="30" height="45" rx="2" fill="#60A5FA" />
              <rect x="270" y="175" width="30" height="55" rx="2" fill="#93C5FD" />
              {/* Laptop base */}
              <path d="M170 250 L330 250 L340 265 L160 265 Z" fill="#CBD5E1" />
              <rect x="235" y="265" width="20" height="4" rx="2" fill="#94A3B8" />

              {/* Floating elements */}
              {/* Gear icon */}
              <circle cx="70" cy="280" r="22" fill="white" stroke="#1A73E8" strokeWidth="2" />
              <circle cx="70" cy="280" r="8" fill="#1A73E8" />
              <path d="M70 258 L70 254 M70 306 L70 302 M48 280 L44 280 M96 280 L92 280 M56 266 L53 263 M84 294 L81 291 M56 294 L53 297 M84 266 L81 269" stroke="#1A73E8" strokeWidth="3" strokeLinecap="round" />

              {/* Growth arrow */}
              <rect x="400" y="260" width="50" height="40" rx="8" fill="#1A73E8" />
              <polyline points="410,285 425,275 435,280 445,265" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <polygon points="445,265 440,268 442,272" fill="white" />

              {/* Bottom stats bar */}
              <rect x="60" y="320" width="120" height="40" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
              <rect x="75" y="332" width="40" height="6" rx="3" fill="#1A73E8" />
              <rect x="75" y="343" width="60" height="4" rx="2" fill="#94A3B8" />
              <circle cx="155" cy="340" r="10" fill="#22C55E" opacity="0.2" />
              <polyline points="150,342 154,338 158,340 162,334" fill="none" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

              <rect x="200" y="320" width="120" height="40" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
              <rect x="215" y="332" width="40" height="6" rx="3" fill="#1A73E8" />
              <rect x="215" y="343" width="60" height="4" rx="2" fill="#94A3B8" />
              <circle cx="295" cy="340" r="10" fill="#22C55E" opacity="0.2" />
              <polyline points="290,342 294,338 298,340 302,334" fill="none" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

              <rect x="340" y="320" width="120" height="40" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
              <rect x="355" y="332" width="40" height="6" rx="3" fill="#1A73E8" />
              <rect x="355" y="343" width="60" height="4" rx="2" fill="#94A3B8" />
              <circle cx="435" cy="340" r="10" fill="#22C55E" opacity="0.2" />
              <polyline points="430,342 434,338 438,340 442,334" fill="none" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
