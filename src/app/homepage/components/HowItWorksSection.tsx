"use client";

import { useEffect, useRef } from "react";

const steps = [
  {
    number: "01",
    label: "Initiation",
    title: "Choose Your Path",
    desc: "Navigate through our Heritage collection or invoke the Oracle to reveal the guardian destined by your Rasi.",
  },
  {
    number: "02",
    label: "Offering",
    title: "Secure Your Boss",
    desc: "Commit to your destiny via the sacred QR. A direct exchange of energy, reserving your selection for 24 hours.",
  },
  {
    number: "03",
    label: "Ascension",
    title: "Claim Your Destiny",
    desc: "Present your digital signature at our Coimbatore sanctuary to finalize the bond and take your Boss home.",
  },
];

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".step-card").forEach((el, i) => {
              setTimeout(() => {
                el.classList.add("opacity-100", "translate-y-0");
                el.classList.remove("opacity-0", "translate-y-12");
              }, i * 300);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-40 px-6 overflow-hidden bg-[#05070a]"
    >
      {/* Background Decorative "BOSS" Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">
        <span className="text-[30vw] font-black italic text-white/[0.01] tracking-tighter">
          PROCESS
        </span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-32">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-12 bg-[#BF953F]" />
            <span className="text-[10px] uppercase tracking-[0.8em] text-[#BF953F] font-black">
              The Protocol
            </span>
          </div>
          <h2 className="text-5xl md:text-8xl font-serif font-black italic text-white tracking-tighter leading-none">
            How to Claim <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#BF953F] to-[#FBF5E9]">
              Your Authority.
            </span>
          </h2>
        </div>

        {/* Steps Grid with Connecting Lines */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 relative border-t border-white/5">
          {steps.map((step, i) => (
            <div
              key={i}
              className="step-card group relative opacity-0 translate-y-12 transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] border-l border-white/5 md:border-r md:last:border-r-0"
            >
              <div className="p-10 md:p-16 h-full flex flex-col space-y-12 hover:bg-white/[0.01] transition-colors duration-700">
                {/* Step Number & Label */}
                <div className="flex justify-between items-start">
                  <span className="text-5xl font-black font-serif text-white/5 group-hover:text-[#BF953F]/20 transition-colors duration-700">
                    {step.number}
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.4em] text-[#BF953F] font-bold border border-[#BF953F]/30 px-3 py-1 rounded-full">
                    {step.label}
                  </span>
                </div>

                <div className="space-y-6">
                  <h3 className="text-2xl font-serif font-bold text-white tracking-tight group-hover:text-[#BF953F] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-white/40 leading-loose font-sans text-sm italic group-hover:text-white/70 transition-colors">
                    {step.desc}
                  </p>
                </div>

                {/* Decorative Shimmer Line */}
                <div className="relative h-px w-full bg-white/5 mt-auto overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#BF953F] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[1.5s] ease-in-out" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Priority Status Footer */}
        <div className="mt-32 flex justify-center">
          <div className="group relative px-10 py-6 rounded-sm border border-[#BF953F]/20 bg-white/[0.02] backdrop-blur-md overflow-hidden">
            {/* Hover Glow */}
            <div className="absolute inset-0 bg-[#BF953F]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="w-10 h-10 rounded-full border-2 border-[#05070a] bg-[#BF953F] flex items-center justify-center shadow-lg">
                    <span className="text-black text-xs font-black">✓</span>
                  </div>
                ))}
              </div>
              <div className="space-y-1">
                <p className="text-[10px] tracking-[0.5em] text-[#BF953F] uppercase font-black">
                  Elite Reservation
                </p>
                <p className="text-xs text-white/40 tracking-widest uppercase">
                  Your selection is held in <span className="text-white font-bold">Absolute Sovereignty</span> for 24 hours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}