"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import AppImage from "@/components/ui/AppImage";

export default function TwoPathsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el) => {
              el.classList.add("revealed");
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef?.current) observer?.observe(sectionRef?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 px-6 overflow-hidden"
      style={{ background: "#05070a" }} // Slightly darker for more depth
    >
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#BF953F]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-8 bg-gradient-to-r from-transparent via-[#BF953F] to-transparent" />
            <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-[#BF953F]/70">
              The Sacred Path
            </span>
            <div className="h-px w-8 bg-gradient-to-r from-transparent via-[#BF953F] to-transparent" />
          </div>
          <h2
            className="font-serif font-black italic reveal reveal-delay-1"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", color: "#FFFFFF", letterSpacing: "-0.02em" }}
          >
            Find Your <span className="text-[#BF953F]">Guardian</span>
          </h2>
          <p className="reveal reveal-delay-2 mt-4 text-white/40 text-sm tracking-widest uppercase">
            "Your Fish. Your Rasi. Your Boss."
          </p>
        </div>

        {/* Single Focused Zodiac Card */}
        <div
          className="relative overflow-hidden rounded-3xl group reveal reveal-delay-3 shadow-[0_30px_100px_-20px_rgba(0,0,0,0.8)]"
          style={{
            background: "linear-gradient(145deg, #0a0c10 0%, #05070a 100%)",
            border: "1px solid rgba(191,149,63,0.2)",
            transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)"
          }}
        >
          {/* Premium badge */}
          <div
            className="absolute top-6 left-6 z-20 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.3em] shadow-xl"
            style={{
              background: "linear-gradient(135deg, #FBF5E9, #BF953F)",
              color: "#05070a"
            }}
          >
            Vedic Premium
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 items-center">
            {/* Image Column */}
            <div className="relative h-[350px] md:h-[550px] md:col-span-2 overflow-hidden">
              <AppImage
                src="https://img.rocket.new/generatedImages/rocket_gen_img_1ec5d6869-1764916296070.png"
                alt="Mystical constellation zodiac wheel"
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                style={{ filter: "saturate(0.5) brightness(0.7)" }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0a0c10] hidden md:block" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c10] via-transparent to-transparent md:hidden" />
            </div>

            {/* Content Column */}
            <div className="p-10 md:p-14 md:col-span-3 space-y-8">
              <div>
                <h3 className="text-4xl font-serif italic font-bold text-white mb-4 tracking-tighter">
                  The Zodiac Oracle
                </h3>
                <p className="text-base leading-relaxed text-white/50 font-sans italic">
                  Align your aquatic sanctuary with the stars. By analyzing your birth alignment, 
                  we reveal the specific Betta variety and sacred flora destined to amplify your energy.
                </p>
              </div>

              <div className="space-y-4">
                <FeatureItem icon="✦" title="Cosmic Personality" desc="Your Rasi determines your fish's dominance." />
                <FeatureItem icon="✦" title="Sacred Flora" desc="Matched plants to balance your Rasi energy." />
              </div>

              <div className="pt-6 flex flex-col sm:flex-row items-center gap-6">
                <Link href="/zodiac-fish" className="w-full sm:w-auto flex-1">
                  <button
                    className="w-full py-5 rounded-sm font-black text-[10px] uppercase tracking-[0.4em] transition-all duration-500 shadow-[0_10px_30px_-10px_rgba(191,149,63,0.3)] hover:shadow-[0_15px_40px_-10px_rgba(191,149,63,0.5)] active:scale-95"
                    style={{
                      background: "linear-gradient(135deg, #FBF5E9 0%, #BF953F 100%)",
                      color: "#05070a"
                    }}
                  >
                    Invoke The Oracle — ₹1499
                  </button>
                </Link>
                <div className="text-center sm:text-right">
                    <p className="text-[10px] uppercase tracking-widest text-white/20">Fixed Value</p>
                    <p className="text-xl font-bold text-white tracking-tighter">₹1,499</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureItem({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <div className="flex gap-4 group/item">
      <span className="text-[#BF953F] text-lg transition-transform group-hover/item:rotate-90 duration-500">{icon}</span>
      <div>
        <h4 className="text-xs font-bold uppercase tracking-widest text-[#BF953F] mb-1">{title}</h4>
        <p className="text-xs text-white/30">{desc}</p>
      </div>
    </div>
  );
}