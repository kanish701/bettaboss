import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "./components/HeroSection";
import PhilosophySection from "./components/PhilosophySection";
import TwoPathsSection from "./components/TwoPathsSection";
import HowItWorksSection from "./components/HowItWorksSection";

export const metadata: Metadata = {
  title: "Rasi Horn — Your Fish. Your Fortune.",
  description:
    "Discover your zodiac-matched. Rasi horn is a premium zodiac-powered fish selection experience. Find the betta that mirrors your cosmic energy.",
  keywords: ["betta fish", "zodiac fish", "rasi fish", "premium betta", "aquarium", "India","Fish tank", "aquarium", "fishtank", "fish aquarium","Ripley's aquarium", "sealife aquarium", "aquarium camden"],
};

export default function Homepage() {
  return (
    <main className="relative bg-[#0a0a0a]">
      <Header />
      <HeroSection />
      <PhilosophySection />
      <TwoPathsSection />
      <HowItWorksSection />
      <Footer />
    </main>
  );
}