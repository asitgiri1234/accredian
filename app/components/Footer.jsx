"use client";

import { useState, useEffect } from "react";
import { GraduationCap, Mail, MapPin } from "lucide-react";

const footerLinks = {
  Accredian: ["About Us", "Blog", "Why Accredian", "Careers"],
  Programs: [
    "Product & Innovation",
    "Gen-AI Mastery",
    "Leadership",
    "Data Insights",
  ],
  Support: ["Help Center", "Privacy Policy", "Terms of Service", "Sitemap"],
};

const socials = [
  { name: "Facebook", icon: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" },
  { name: "LinkedIn", icon: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z" },
  { name: "Twitter", icon: "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" },
];

export default function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-[#1a1a2e] pt-16 pb-8">
      <div className="container-main">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <a href="#" className="inline-flex items-center gap-2">
              <GraduationCap className="text-primary" size={28} />
              <span className="text-lg font-bold text-white">Accredian</span>
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-gray-400">
              Credentials that matter. Empowering enterprises with world-class
              training and development solutions.
            </p>

            <div className="mt-5 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href="#"
                  aria-label={s.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-gray-400 transition-colors hover:bg-primary hover:text-white"
                >
                  <svg
                    className="h-4 w-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d={s.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                {category}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-gray-400 transition-colors hover:text-primary"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-2 text-sm text-gray-400">
              <span className="inline-flex items-center gap-2">
                <Mail size={14} className="text-primary" />
                enterprise@accredian.com
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin size={14} className="text-primary" />
                4th Floor, 250, Phase IV, Udyog Vihar, Gurugram, Haryana
              </span>
            </div>
            <p className="text-xs text-gray-500">
              &copy; {year} Accredian. A Brand of
              FullStack Education Pvt Ltd. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
