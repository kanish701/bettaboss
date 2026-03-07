"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Static Image Imports
import mesham from "../../../../public/img/mesham.png";
import rishabam from "../../../../public/img/rishabam.png";
import mithunam from "../../../../public/img/mithunam.png";
import kadagam from "../../../../public/img/kadagam.png";
import simmam from "../../../../public/img/simmam.png";
import kanni from "../../../../public/img/kanni.png";
import thulam from "../../../../public/img/thulam.png";
import viruchigam from "../../../../public/img/viruchigam.png";
import dhanusu from "../../../../public/img/dhanusu.png";
import magaram from "../../../../public/img/magaram.png";
import kumbam from "../../../../public/img/kumbam.png";
import meenam from "../../../../public/img/meenam.png";
import qrCode from "../../../../public/img/qr-code.jpeg";

const zodiacData = [
  { rasi: "Mesham", nakshatras: ["Ashwini", "Bharani", "Krittika"], betta: "Red Super", flowerhorn: "Red Dragon Flowerhorn", color: "#FF0000", img: mesham },
  { rasi: "Rishabam", nakshatras: ["Krittika", "Rohini", "Mrigashirsha"], betta: "Green Super", flowerhorn: "Golden Base Flowerhorn", color: "#228B22", img: rishabam },
  { rasi: "Mithunam", nakshatras: ["Mrigashirsha", "Thiruvathirai", "Punarpoosam"], betta: "Blue Super", flowerhorn: "Blue Dragon Flowerhorn", color: "#0000FF", img: mithunam },
  { rasi: "Kadagam", nakshatras: ["Punarpoosam", "Poosam", "Ayilyam"], betta: "White Super", flowerhorn: "Pearl White Flowerhorn", color: "#FFFFFF", img: kadagam },
  { rasi: "Simmam", nakshatras: ["Magham", "Pooram", "Uthiram"], betta: "Gold Super", flowerhorn: "Golden Monkey Flowerhorn", color: "#FFD700", img: simmam },
  { rasi: "Kanni", nakshatras: ["Uthiram", "Hastham", "Chithirai"], betta: "Purple Super", flowerhorn: "Kamfa Flowerhorn", color: "#800080", img: kanni },
  { rasi: "Thulam", nakshatras: ["Chithirai", "Swathi", "Visakam"], betta: "Pink Super", flowerhorn: "Pink Flowerhorn", color: "#FFC0CB", img: thulam },
  { rasi: "Viruchigam", nakshatras: ["Visakam", "Anusham", "Kettai"], betta: "Black Super", flowerhorn: "Black Dragon Flowerhorn", color: "#0a0a0a", img: viruchigam },
  { rasi: "Dhanusu", nakshatras: ["Moolam", "Pooradam", "Uthiradam"], betta: "Orange Super", flowerhorn: "Super Red Flowerhorn", color: "#FFA500", img: dhanusu },
  { rasi: "Magaram", nakshatras: ["Uthiradam", "Thiruvonam", "Avittam"], betta: "Copper Super", flowerhorn: "Thai Silk Flowerhorn", color: "#B87333", img: magaram },
  { rasi: "Kumbam", nakshatras: ["Avittam", "Sathayam", "Poorattathi"], betta: "Turquoise Super", flowerhorn: "Blue Kamfa Flowerhorn", color: "#40E0D0", img: kumbam },
  { rasi: "Meenam", nakshatras: ["Poorattathi", "Uthirattathi", "Revathi"], betta: "Galaxy Super", flowerhorn: "ZZ Flowerhorn", color: "#4169E1", img: meenam },
];

export default function ZodiacReveal() {
  const [dob, setDob] = useState("");
  const [selectedRasi, setSelectedRasi] = useState("");
  const [selectedNakshatra, setSelectedNakshatra] = useState("");
  const [isCalculating, setIsCalculating] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [result, setResult] = useState<any>(null);

  const availableNakshatras = useMemo(() => {
    return zodiacData.find(z => z.rasi === selectedRasi)?.nakshatras || [];
  }, [selectedRasi]);

  const handleInvoke = () => {
    setIsCalculating(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      const found = zodiacData.find(z => z.rasi === selectedRasi);
      if (found) setResult({ ...found, dob });
      setIsCalculating(false);
    }, 2000);
  };

  return (
    <main className="min-h-screen bg-[#05070a] text-white font-serif selection:bg-[#BF953F]/30 overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#BF953F]/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[120px] rounded-full" />
      </div>

      <Header />

      <div className="max-w-7xl mx-auto pt-44 pb-24 px-6 relative z-10">
        {!result && !isCalculating && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="text-center mb-16">
              <span className="text-[#BF953F] text-[10px] uppercase tracking-[0.8em] font-bold block mb-4">Celestial Alignment</span>
              <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-6 uppercase leading-tight">
                Discover Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#FBF5E9] to-[#BF953F]">Sacred Guardian</span>
              </h1>
              <p className="max-w-xl mx-auto text-white/40 font-sans text-sm leading-relaxed uppercase tracking-widest">
                Enter your birth details to reveal the aquatic predator aligned with your cosmic signature.
              </p>
            </div>

            <div className="max-w-2xl mx-auto space-y-3">
              {/* Field 1 — Date of Birth */}
              <LuxuryInput
                label="Date of Origin"
                step="01"
                type="date"
                value={dob}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDob(e.target.value)}
              />

              {/* Field 2 — Rasi */}
              <CustomDropdown
                label="Zodiac Sign (Rasi)"
                step="02"
                value={selectedRasi}
                onChange={(val: string) => { setSelectedRasi(val); setSelectedNakshatra(""); }}
                options={zodiacData.map(z => z.rasi)}
                placeholder="Select your Rasi…"
              />

              {/* Field 3 — Nakshatra */}
              <CustomDropdown
                label="Birth Star (Nakshatra)"
                step="03"
                value={selectedNakshatra}
                onChange={(val: string) => setSelectedNakshatra(val)}
                options={availableNakshatras}
                placeholder={selectedRasi ? "Select your Nakshatra…" : "Select Rasi first…"}
                disabled={!selectedRasi}
              />

              <button
                onClick={handleInvoke}
                disabled={!dob || !selectedRasi || !selectedNakshatra}
                className="mt-4 w-full py-7 group relative overflow-hidden border border-[#BF953F]/40 hover:border-[#BF953F] transition-all duration-500 active:scale-[0.98] disabled:opacity-20 disabled:cursor-not-allowed"
              >
                <div className="absolute inset-0 bg-[#BF953F] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out origin-left" />
                <span className="relative z-10 flex items-center justify-center gap-6 text-[10px] tracking-[0.6em] font-black uppercase group-hover:text-black transition-colors duration-300">
                  <span className="w-8 h-px bg-[#BF953F] group-hover:bg-black transition-colors duration-300" />
                  Invoke the Oracle
                  <span className="w-8 h-px bg-[#BF953F] group-hover:bg-black transition-colors duration-300" />
                </span>
              </button>
            </div>
          </div>
        )}

        {isCalculating && (
          <div className="flex flex-col items-center justify-center py-40 animate-pulse">
            <div className="w-24 h-24 border-t-2 border-[#BF953F] rounded-full animate-spin mb-8" />
            <p className="text-[#BF953F] tracking-[1em] text-[10px] uppercase font-bold">Reading the Stars</p>
          </div>
        )}

        {result && !isCalculating && (
          <div className="animate-in fade-in zoom-in-95 duration-1000">
            <button onClick={() => setResult(null)} className="mb-12 text-[10px] uppercase tracking-widest text-white/40 hover:text-[#BF953F] flex items-center gap-2">
              <span>←</span> Reset Alignment
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-7 relative group">
                <div className="absolute -inset-1 bg-gradient-to-b from-[#BF953F] to-transparent opacity-20 blur-2xl" />
                <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_80px_-20px_rgba(191,149,63,0.3)]">
                  <Image src={result.img} alt={result.betta} fill className="object-cover scale-105 group-hover:scale-110 transition-transform duration-[10s] ease-in-out" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070a] via-transparent to-transparent" />
                </div>
              </div>

              <div className="lg:col-span-5 space-y-8 pt-6">
                <div>
                  <h2 className="text-[10px] uppercase tracking-[0.6em] text-[#BF953F] font-bold mb-2">The Guardian Revealed</h2>
                  <h3 className="text-5xl font-black italic tracking-tighter leading-tight">{result.betta}</h3>
                  <p className="text-xl text-white/40 mt-2 italic">Celestial Alternative: {result.flowerhorn}</p>
                </div>

                <div className="space-y-6">
                  <p className="text-white/50 font-sans text-sm leading-relaxed">
                    "Crafted for the energy of <span className="text-white font-bold">{selectedNakshatra}</span>, this pairing demands authority. Whether you choose the {result.betta} or the {result.flowerhorn}, your space will command respect."
                  </p>
                </div>

                <div className="pt-8 border-t border-white/10 flex items-center justify-between gap-4">
                  <button onClick={() => setShowPayment(true)} className="px-8 py-6 bg-[#BF953F] text-black hover:bg-white transition-all flex-1 text-center shadow-[0_0_30px_rgba(191,149,63,0.3)]">
                    <span className="text-[10px] uppercase font-black tracking-[0.3em]">Complete your Purchase — ₹1,499</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {showPayment && (
        <div className="fixed inset-0 z-[600] flex items-center justify-center p-4 bg-[#05070a]/95 backdrop-blur-xl animate-in fade-in duration-500">
          <div className="relative w-full max-w-lg bg-[#0a0c10] border border-[#BF953F]/30 p-8 md:p-12 rounded-3xl shadow-[0_0_100px_-20px_rgba(191,149,63,0.2)] max-h-[90vh] overflow-y-auto">
            <button onClick={() => setShowPayment(false)} className="absolute top-6 right-6 text-white/20 hover:text-[#BF953F] transition-colors p-2 text-2xl font-light">✕</button>

            <div className="text-center space-y-8">
              <header className="space-y-2">
                <p className="text-[#BF953F] text-[10px] uppercase tracking-[0.6em] font-bold">Ownership Ritual</p>
                <h3 className="text-3xl font-black italic tracking-tighter uppercase">Claim Your {result?.betta.split(' ')[0]}</h3>
              </header>

              {/* 📱 MOBILE ONLY: Direct UPI Button */}
              <div className="space-y-4">
                <a
                  href={`upi://pay?pa=9087612000@ybl&pn=RasiHorn&am=1499&cu=INR&tn=Guardian%20${result?.betta}`}
                  className="flex items-center justify-center gap-4 w-full py-5 bg-[#BF953F] text-black font-black uppercase tracking-[0.2em] text-xs rounded-xl hover:bg-white transition-all shadow-[0_10px_30px_-10px_rgba(191,149,63,0.5)]"
                >
                  <span className="text-xl">📱</span>
                  Pay using UPI App
                </a>
                <p className="text-[9px] text-white/40 uppercase tracking-[0.2em]">Google Pay, PhonePe, Paytm, etc.</p>
              </div>

              <div className="flex items-center gap-4 py-2">
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-[10px] text-white/20 uppercase font-black">OR SCAN QR</span>
                <div className="h-px flex-1 bg-white/10" />
              </div>

              {/* 💻 DESKTOP/FALLBACK: QR Code */}
              <div className="relative inline-block group">
                <div className="relative bg-white p-4 rounded-2xl shadow-2xl">
                  <Image src={qrCode} alt="Payment QR Code" width={200} height={200} className="rounded-lg" />
                  <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#BF953F] -translate-x-2 -translate-y-2" />
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#BF953F] translate-x-2 translate-y-2" />
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-[0.4em] text-white/30">Total Value</p>
                  <p className="text-5xl font-sans font-bold text-white tracking-tighter">₹1,499</p>
                </div>

                <div className="bg-white/[0.03] border border-white/5 p-6 rounded-2xl space-y-4 text-left">
                  <p className="text-[11px] text-white/60 leading-relaxed font-sans">
                    1. Click the button or scan the QR.<br />
                    2. Complete payment of ₹1,499.<br />
                    3. Share the <span className="text-[#BF953F] font-bold">Screenshot</span> on WhatsApp.
                  </p>

                  <div className="pt-2">
                    <a href={`https://wa.me/919087612000?text=I%20have%20completed%20the%20payment%20for%20my%20${result?.betta}%20Guardian.`} target="_blank" className="flex items-center justify-center gap-3 w-full py-4 border border-[#BF953F]/30 text-[#BF953F] hover:text-white hover:border-[#BF953F] transition-all text-[10px] uppercase tracking-[0.3em] font-bold rounded-lg">
                      <span>Confirm on WhatsApp</span><span className="text-lg">→</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </main>
  );
}

// Sub-components
function LuxuryInput({ label, step, type, value, onChange }: any) {
  const hasValue = Boolean(value);
  return (
    <div className={`group relative flex items-center gap-6 px-7 py-6 border transition-all duration-500 ${hasValue
      ? "border-[#BF953F]/60 bg-[#BF953F]/[0.04]"
      : "border-white/[0.08] bg-white/[0.02] hover:border-[#BF953F]/30 hover:bg-white/[0.03]"
      }`}>
      <span className={`text-3xl font-black font-serif italic transition-colors duration-500 shrink-0 ${hasValue ? "text-[#BF953F]/50" : "text-white/5 group-hover:text-[#BF953F]/20"
        }`}>{step}</span>
      <div className="flex-1 min-w-0">
        <p className="text-[9px] uppercase tracking-[0.5em] text-[#BF953F] font-black mb-2 opacity-70">{label}</p>
        <input
          type={type}
          value={value}
          onChange={onChange}
          className="w-full bg-transparent outline-none text-white font-sans text-base font-medium border-none focus:ring-0 [color-scheme:dark]"
        />
      </div>
      {hasValue && <span className="text-[#BF953F] text-lg shrink-0">✓</span>}
    </div>
  );
}

function CustomDropdown({ label, step, value, onChange, options, placeholder, disabled }: {
  label: string;
  step: string;
  value: string;
  onChange: (val: string) => void;
  options: string[];
  placeholder?: string;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const hasValue = Boolean(value);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      {/* Trigger */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setOpen(o => !o)}
        className={`w-full group flex items-center gap-6 px-7 py-6 border transition-all duration-500 text-left ${disabled
          ? "border-white/5 bg-transparent opacity-30 cursor-not-allowed"
          : open
            ? "border-[#BF953F]/80 bg-[#BF953F]/[0.06]"
            : hasValue
              ? "border-[#BF953F]/60 bg-[#BF953F]/[0.04]"
              : "border-white/[0.08] bg-white/[0.02] hover:border-[#BF953F]/30 hover:bg-white/[0.03]"
          }`}
        suppressHydrationWarning
      >
        {/* Step */}
        <span className={`text-3xl font-black font-serif italic transition-colors duration-500 shrink-0 select-none ${open || hasValue ? "text-[#BF953F]/50" : "text-white/5 group-hover:text-[#BF953F]/20"
          }`}>{step}</span>

        {/* Label + Value */}
        <div className="flex-1 min-w-0">
          <p className="text-[9px] uppercase tracking-[0.5em] text-[#BF953F] font-black mb-1 opacity-70">{label}</p>
          <p className={`font-sans text-base font-medium truncate transition-colors ${hasValue ? "text-white" : "text-white/30"
            }`}>
            {value || placeholder || "Select…"}
          </p>
        </div>

        {/* Icon */}
        <span className={`shrink-0 text-xs transition-all duration-300 ${hasValue
          ? "text-[#BF953F] text-lg"
          : open
            ? "text-[#BF953F]/60 rotate-180"
            : "text-white/20 group-hover:text-[#BF953F]/40"
          }`}>
          {hasValue && !open ? "✓" : "▾"}
        </span>
      </button>

      {/* Dropdown Panel */}
      <div className={`absolute left-0 right-0 z-50 mt-1 overflow-hidden border border-[#BF953F]/30 bg-[#0a0c10] backdrop-blur-xl shadow-[0_20px_60px_-10px_rgba(0,0,0,0.8)] transition-all duration-300 ${open ? "max-h-64 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}>
        <div className="overflow-y-auto max-h-64 py-1 scrollbar-thin scrollbar-thumb-[#BF953F]/20 scrollbar-track-transparent">
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => { onChange(opt); setOpen(false); }}
              className={`w-full flex items-center gap-4 px-7 py-4 text-left transition-all duration-200 group ${value === opt
                ? "bg-[#BF953F]/15 text-[#BF953F]"
                : "text-white/60 hover:bg-white/[0.04] hover:text-white"
                }`}
            >
              {value === opt && (
                <span className="text-[#BF953F] text-xs shrink-0">✓</span>
              )}
              <span className={`font-sans text-sm font-medium ${value === opt ? "" : "ml-5"
                }`}>{opt}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}