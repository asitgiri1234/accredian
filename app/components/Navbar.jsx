"use client";

import { useState } from "react";
import { Menu, X, GraduationCap } from "lucide-react";

const navLinks = [
  { label: "Programs", href: "#features" },
  { label: "Solutions", href: "#how-it-works" },
  { label: "About", href: "#testimonials" },
  { label: "Contact", href: "#cta" },
];

export default function Navbar({ onBookDemo }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border-light bg-white/90 backdrop-blur-md">
      <nav className="container-main flex h-16 items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <GraduationCap className="text-primary" size={28} />
          <div className="flex flex-col leading-none">
            <span className="text-lg font-bold text-text-dark">Accredian</span>
            <span className="text-[10px] font-medium tracking-wide text-text-muted uppercase">
              Enterprise
            </span>
          </div>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-text-gray transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={onBookDemo}
            className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
          >
            Book Demo
          </button>
        </div>

        <button
          className="rounded-md p-2 text-text-dark md:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-border-light bg-white px-4 pb-4 md:hidden">
          <div className="flex flex-col gap-3 pt-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-text-gray transition-colors hover:bg-primary-light hover:text-primary"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileOpen(false);
                onBookDemo();
              }}
              className="mt-1 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
            >
              Book Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
