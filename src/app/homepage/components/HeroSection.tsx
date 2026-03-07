"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import AppImage from "@/components/ui/AppImage";
import heroimg from "../../../../public/img/Rasi Horn Images.png";

export default function AsymmetricHero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current || window.innerWidth < 1024) return; // Disable parallax on mobile for performance
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const xRatio = (clientX / innerWidth - 0.5) * 10;
      const yRatio = (clientY / innerHeight - 0.5) * 8;

      const elements = heroRef.current.querySelectorAll<HTMLElement>(".parallax-element");
      elements.forEach((el) => {
        const speed = parseFloat(el.getAttribute("data-speed") || "1");
        el.style.transform = `translate(${xRatio * speed}px, ${yRatio * speed}px)`;
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col lg:grid lg:grid-cols-10 items-center overflow-hidden pt-20 lg:pt-0"
      style={{ background: "#05070a" }}
    >
      {/* 1. VISUAL COLUMN - Adjusts height dynamically for mobile */}
      <div className="w-full lg:col-span-5 h-[50vh] sm:h-[60vh] lg:h-full relative z-10 p-6 sm:p-10 lg:p-20 group order-1 lg:order-none">

        <div className="relative h-full w-full max-w-[500px] lg:max-w-none mx-auto flex items-center justify-center">
          <div className="relative aspect-[4/5] w-full max-h-full">
            <AppImage
              src={heroimg.src}
              alt="Royal Rasi Horn"
              className="w-full h-full object-contain lg:object-cover transition-all duration-[3s] group-hover:scale-110 bg-transparent"
              priority
            />
          </div>
        </div>

        {/* Parallax Background Text - Scaled down for mobile */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center lg:block">
          <span
            data-speed="1.2"
            className="parallax-element absolute bottom-[5%] lg:bottom-[10%] left-[5%] text-[8rem] sm:text-[12rem] lg:text-[15rem] font-black text-white/[0.03] uppercase select-none font-serif tracking-tighter"
          >
            Rasi
          </span>
        </div>
      </div>

      {/* 2. TYPOGRAPHY COLUMN - Focused padding and alignment for mobile */}
      <div className="w-full lg:col-span-5 relative z-20 px-6 sm:px-10 pb-20 lg:pb-0 lg:px-16 space-y-8 lg:space-y-12 order-2 lg:order-none text-center lg:text-left">

        {/* Vedic Alignment Subheader */}
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-300">
          <div className="h-px w-20 bg-gradient-to-r from-transparent via-[#BF953F]/40 to-transparent mx-auto lg:mx-0" />
          <p className="text-[#BF953F] text-[10px] lg:text-xs font-black uppercase tracking-[0.5em] lg:tracking-[0.8em] font-sans opacity-80 mb-2">
            Celestial Matching Collection
          </p>
          <h2 className="text-[#FBF5E9] font-serif font-black italic tracking-tighter" style={{ fontSize: "clamp(1.5rem, 4vw, 2.8rem)" }}>
            "Your Fish. Your Fortune"
          </h2>
        </div>

        {/* Ultra-luxury Header Scale */}
        <h1 className="text-white font-serif font-black tracking-tighter leading-[0.9] lg:leading-[0.85] uppercase" style={{ fontSize: "clamp(2.8rem, 8vw, 6rem)" }}>
          The Zodiac<br /> Revealed.
        </h1>

        <p className="max-w-md mx-auto lg:mx-0 text-white/50 text-xs lg:text-sm leading-relaxed font-sans italic animate-in fade-in duration-1000 delay-700">
          "Define your aquatic sanctuary. Rasi Horn goes beyond the hobby, curating specialized guardians aligned with your Vedic personality."
        </p>

        {/* Singular, High-Fashion Action - Stacked on tiny screens */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 lg:gap-7">
          <Link href="/zodiac-fish" className="w-full sm:w-auto">
            <button className="relative w-full sm:min-w-[260px] py-5 lg:py-6 rounded-sm bg-[#BF953F] hover:bg-white text-black font-black uppercase tracking-[0.4em] text-[10px] transition-all duration-500 shadow-[0_15px_40px_-10px_rgba(191,149,63,0.3)]">
              Discover My Fortune
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </button>
          </Link>
          <div className="flex flex-col items-center lg:items-end font-sans">
            <p className="text-[9px] lg:text-[10px] uppercase tracking-[0.5em] text-white/20">Vedic Premium</p>
            <p className="text-xl lg:text-2xl font-bold font-sans text-white tracking-tighter">₹1,499</p>
          </div>
        </div>
      </div>

      {/* Est. Footer Decor - Hidden on small mobile */}
      <div className="absolute left-6 lg:left-8 bottom-8 lg:bottom-12 hidden sm:block z-20">
        <p className="rotate-[-90deg] origin-left text-[8px] lg:text-[9px] tracking-[0.6em] text-white/10 uppercase font-bold">
          Est. 2026 © Rasi Horn Collective
        </p>
      </div>
    </section>
  );
}