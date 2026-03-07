import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AboutContent from "./components/AboutContent";

export const metadata: Metadata = {
    title: "About Us — Rasi Horn",
    description:
        "Learn the story behind rasi horn — a premium zodiac-powered betta fish curation experience rooted in Vedic tradition and aquatic artistry, hand-crafted in Coimbatore, India.",
    keywords: ["about rasi horn", "betta fish india", "zodiac fish", "premium aquarium"],
};

export default function AboutPage() {
    return (
        <main className="relative bg-[#05070a]">
            <Header />
            <AboutContent />
            <Footer />
        </main>
    );
}
