"use client";

import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrackRecord from "./components/TrackRecord";
import LogoCloud from "./components/LogoCloud";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";
import ValueProp from "./components/ValueProp";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import LeadForm from "./components/LeadForm";

export default function Home() {
  const [formOpen, setFormOpen] = useState(false);

  const openForm = () => setFormOpen(true);
  const closeForm = () => setFormOpen(false);

  return (
    <div className="flex flex-1 flex-col">
      <Navbar onBookDemo={openForm} />
      <main className="flex-1">
        <Hero onEnquire={openForm} />
        <TrackRecord />
        <LogoCloud />
        <Features />
        <HowItWorks />
        <Testimonials />
        <ValueProp />
        <CTASection onContact={openForm} />
      </main>
      <Footer />
      <LeadForm isOpen={formOpen} onClose={closeForm} />
    </div>
  );
}
