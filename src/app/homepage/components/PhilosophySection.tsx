"use client";

import { useEffect, useRef, useState } from "react";

export default function PhilosophySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // If the section is in view, trigger the internal reveal
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { 
        threshold: 0.1, // Trigger earlier for better UX
        rootMargin: "0px 0px -50px 0px" // Trigger before it fully enters
      }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 px-6 overflow-hidden border-t border-white/5"
      style={{ background: "#05070a" }}
    >
      {/* 1. CELESTIAL AMBIENCE */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-[-10%] w-[500px] h-[500px] bg-[#BF953F]/5 blur-[120px] rounded-full opacity-50" />
        <div className="absolute top-1/4 right-[-5%] w-[400px] h-[400px] bg-blue-900/10 blur-[100px] rounded-full opacity-30" />
      </div>

      <div className="max-w-6xl mx-auto text-center relative z-10">

        {/* Label Architecture */}
        <div className={`flex items-center justify-center gap-6 mb-12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#BF953F]" />
          <span className="text-[10px] uppercase tracking-[0.8em] font-black text-[#BF953F]">
            The Sovereign Creed
          </span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#BF953F]" />
        </div>

        {/* Cinematic Quote */}
        <h2
          className={`font-serif font-black italic leading-[1.1] tracking-tighter mb-12 transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", color: "#FFFFFF" }}
        >
          "Some Bosses are not bought. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#FBF5E9] to-[#BF953F]">
            They are written in your Rasi."
          </span>
        </h2>

        {/* Philosophical Body */}
        <p
          className={`text-base md:text-xl leading-relaxed max-w-3xl mx-auto mb-24 font-sans italic transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ color: "rgba(255,255,255,0.4)" }}
        >
          The ancient science of Jyotish — the cosmic map of your birth — reveals your power animal.
          At Rasi Horn, we bridge the mystical and the aquatic. Each guardian carries the energy
          of a zodiac sign, inviting cosmic sovereignty into your sanctuary.
        </p>

        {/* 2. THE VEDIC MONOLITHS (Pillars) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 border border-white/5 shadow-2xl overflow-hidden">
          {[
            {
              icon: "✦",
              title: "Cosmic Alignment",
              desc: "Every guardian is mapped to a zodiac sign through centuries of Vedic tradition and energetic matching.",
            },
            {
              icon: "♔",
              title: "Royal Curation",
              desc: "We do not operate a store; we curate a gallery. Every Boss is hand-selected for its aura and pedigree.",
            },
            {
              icon: "◈",
              title: "Destined Bond",
              desc: "Once the offering is made, your Boss is held in absolute sovereignty for 24 hours, waiting only for you.",
            },
          ].map((pillar, i) => (
            <div
              key={pillar.title}
              className={`bg-[#05070a] p-12 group relative overflow-hidden hover:bg-white/[0.01] transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: isVisible ? `${(i + 4) * 150}ms` : "0ms" }}
            >
              {/* Shimmer Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#BF953F]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="relative z-10">
                <div className="text-4xl mb-8 group-hover:scale-110 transition-transform duration-500" style={{ color: "#BF953F" }}>
                  {pillar.icon}
                </div>
                <h3 className="text-xs font-black uppercase tracking-[0.4em] mb-4 text-white">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-loose text-white/30 group-hover:text-white/60 transition-colors">
                  {pillar.desc}
                </p>
              </div>

              {/* Decorative Corner */}
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-[#BF953F]/20 group-hover:border-[#BF953F]/60 transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}