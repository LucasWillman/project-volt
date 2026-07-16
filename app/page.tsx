"use client";

import Hero from "@/components/Hero";
import ToolCard from "@/components/ToolCard";
import Footer from "@/components/Footer";
export default function Home() {

  return (
    <main className="min-h-screen bg-white">
<Hero />
<div className="mt-20 w-full">

  <h2 className="text-center text-3xl font-bold text-gray-900">
    Popular Tools
  </h2>

  <p className="mt-2 text-center text-gray-600">
    Quick access to the most-used electrician resources.
  </p>

  <div className="mt-10 grid gap-6 md:grid-cols-2">

  <ToolCard
    title="Ohm's Law Calculator"
    icon="⚡"
    description="Calculate volts, amps, watts and resistance instantly."
    href="/calculators/ohms-law"
  />

  <ToolCard
    title="Voltage Drop"
    icon="📏"
    description="Professional voltage drop calculator."
    comingSoon
  />

  <ToolCard
    title="Wire Size"
    icon="🔌"
    description="Find the proper conductor size."
    comingSoon
  />

  <ToolCard
    title="NEC References"
    icon="💡"
    description="Search NEC code articles quickly."
    comingSoon
  />

</div>

</div>
<Footer />
    </main>
  );
}