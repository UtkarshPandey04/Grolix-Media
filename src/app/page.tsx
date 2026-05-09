"use client";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import Hero from "@/components/sections/Hero";
import Ticker from "@/components/sections/Ticker";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import WhyUs from "@/components/sections/WhyUs";
import FinalCTA from "@/components/sections/FinalCTA";

export default function HomePage() {
  useScrollReveal();
  return (
    <>
      <Hero />
      <Ticker />
      <Services />
      <Process />
      <WhyUs />
      <FinalCTA />
    </>
  );
}
