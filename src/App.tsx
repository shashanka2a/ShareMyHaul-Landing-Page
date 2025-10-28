"use client";
import { Hero } from "./components/Hero";
import { SafetyBlock } from "./components/SafetyBlock";
import { HowItWorks } from "./components/HowItWorks";
import { WhyItMatters } from "./components/WhyItMatters";
import { VisionQuote } from "./components/VisionQuote";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Hero />
      <SafetyBlock />
      <HowItWorks />
      <WhyItMatters />
      <VisionQuote />
      <Footer />
    </div>
  );
}
