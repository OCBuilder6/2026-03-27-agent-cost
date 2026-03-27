"use client";

import { useState } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Dashboard from "@/components/Dashboard";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";

export default function Home() {
  const [activeSection, setActiveSection] = useState<"landing" | "demo">("landing");

  return (
    <main className="min-h-screen bg-white">
      <Nav onDemoClick={() => setActiveSection("demo")} />
      {activeSection === "landing" ? (
        <>
          <Hero onDemoClick={() => setActiveSection("demo")} />
          <Features />
          <HowItWorks />
          <Pricing />
        </>
      ) : (
        <Dashboard onBack={() => setActiveSection("landing")} />
      )}
      <Footer />
    </main>
  );
}
