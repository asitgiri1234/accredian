"use client";

export default function SectionHeading({ title, highlight, subtitle, light = false }) {
  return (
    <div className="text-center mb-12">
      <h2
        className={`text-3xl sm:text-4xl font-bold tracking-tight ${
          light ? "text-white" : "text-text-dark"
        }`}
      >
        {title}{" "}
        <span className="text-primary">{highlight}</span>
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-lg ${
            light ? "text-white/80" : "text-text-gray"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
