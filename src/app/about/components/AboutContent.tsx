"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export default function AboutContent() {
    const revealRefs = useRef<HTMLDivElement[]>([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("opacity-100", "translate-y-0");
                        entry.target.classList.remove("opacity-0", "translate-y-10");
                    }
                });
            },
            { threshold: 0.1 }
        );
        revealRefs.current.forEach((el) => { if (el) observer.observe(el); });
        return () => observer.disconnect();
    }, []);

    const addRef = (el: HTMLDivElement | null) => {
        if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el);
    };

    return (
        <div className="bg-[#05070a] text-white selection:bg-[#BF953F]/30">

            {/* ══════════════════════════════════════════
          1. HERO — Written in the Stars
      ══════════════════════════════════════════ */}
            <section className="relative min-h-screen flex flex-col justify-end pb-28 px-6 lg:px-20 overflow-hidden">
                {/* Ambient glows */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-[-15%] left-[-10%] w-[65%] h-[75%] bg-[#BF953F]/7 blur-[200px] rounded-full" />
                    <div className="absolute bottom-0 right-0 w-[40%] h-[50%] bg-blue-950/15 blur-[160px] rounded-full" />
                </div>
                {/* Faint vertical grid */}
                <div className="absolute inset-0 flex justify-around opacity-[0.02] pointer-events-none">
                    {[0, 1, 2, 3, 4].map((i) => <div key={i} className="w-px h-full bg-white" />)}
                </div>
                {/* Large ghost text */}
                <span className="absolute bottom-0 right-0 text-[35vw] font-serif italic leading-none text-white/[0.015] select-none pointer-events-none tracking-tighter">
                    Rasi
                </span>

                <div
                    ref={addRef}
                    className="relative max-w-5xl opacity-0 translate-y-10 transition-all duration-1000 pt-40"
                >
                    <p className="text-[#BF953F] text-[10px] uppercase tracking-[0.8em] font-bold mb-8">
                        Est. 2026 — RasiHorn
                    </p>
                    <h1
                        className="font-serif font-black italic leading-[0.85] tracking-tighter text-white mb-10"
                        style={{ fontSize: "clamp(3.5rem, 10vw, 8rem)" }}
                    >
                        Written in<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#FBF5E9] to-[#BF953F]">
                            the Stars.
                        </span>
                    </h1>
                    <p className="max-w-2xl text-white/50 text-base md:text-lg leading-relaxed font-sans italic border-l-2 border-[#BF953F]/30 pl-8">
                        "At RasiHorn, we believe that every life is guided by the stars and every home
                        deserves prosperity, harmony, and positive energy."
                    </p>
                </div>

                {/* Vertical decor */}
                <div className="absolute right-10 bottom-24 hidden xl:block">
                    <p className="rotate-90 origin-right text-[9px] tracking-[0.6em] text-white/10 uppercase font-bold">
                        Coimbatore, India — 2026
                    </p>
                </div>
            </section>

            {/* Gold separator */}
            <div className="h-px bg-gradient-to-r from-transparent via-[#BF953F]/30 to-transparent" />

            {/* ══════════════════════════════════════════
          2. SOUL — Aquatics meets Spirituality
      ══════════════════════════════════════════ */}
            <section className="py-32 px-6 lg:px-20">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 items-center">

                    {/* Image block */}
                    <div
                        ref={addRef}
                        className="opacity-0 translate-y-10 transition-all duration-1000"
                    >
                        <div className="relative aspect-[3/4] border border-[#BF953F]/15 overflow-hidden rounded-sm group bg-[#05070a]"
                            style={{ boxShadow: "0 40px 120px -40px rgba(0,0,0,0.9)" }}>
                            {/* Zodiac wheel image */}
                            <img
                                src="https://img.freepik.com/free-vector/zodiac-circle-with-horoscope-signs-fish-pisces-scorpio-aquarius-zodiak-aries-virgo-vector-illustration_1284-46992.jpg?semt=ais_rp_50_assets&w=740&q=80"
                                alt="Zodiac wheel with horoscope signs"
                                className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-105 opacity-80 group-hover:opacity-100"
                            />
                            {/* Overlay gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#05070a] via-[#05070a]/20 to-transparent" />
                            {/* Bottom label */}
                            <div className="absolute bottom-8 left-8 right-8">
                                <div className="h-px bg-gradient-to-r from-[#BF953F]/40 to-transparent mb-4" />
                                <p className="text-[9px] uppercase tracking-[0.5em] text-[#BF953F]/50 font-bold">
                                    Zodiac Flowerhorn — Premium Selection
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Text block */}
                    <div
                        ref={addRef}
                        className="opacity-0 translate-y-10 transition-all duration-1000 space-y-10"
                    >
                        <div>
                            <p className="text-[10px] uppercase tracking-[0.6em] text-[#BF953F] font-bold mb-6 opacity-80">
                                Our Philosophy
                            </p>
                            <h2
                                className="font-serif font-black italic tracking-tighter text-white leading-[0.9] mb-8"
                                style={{ fontSize: "clamp(2rem, 5vw, 3.8rem)" }}
                            >
                                Aquatics Meets<br />
                                <span className="text-[#BF953F]">Spirituality</span>
                            </h2>
                            <p className="text-white/55 text-base leading-loose font-sans">
                                Our concept blends the beauty of Flowerhorn fish with the wisdom of astrology,
                                creating a unique experience where aquatics meet spirituality. Each fish is
                                aligned with different zodiac signs (Rasi), allowing customers to choose a
                                Flowerhorn that resonates with their astrological identity.
                            </p>
                        </div>

                        <p className="text-white/50 text-base leading-loose font-sans">
                            Flowerhorn fish are widely known as symbols of luck, strength, and prosperity in
                            many cultures. At RasiHorn, we take this belief further — carefully selecting and
                            grooming our Flowerhorns with a deeper spiritual approach.
                        </p>

                        <div className="h-px bg-gradient-to-r from-[#BF953F]/40 to-transparent" />

                        <div className="space-y-5">
                            {[
                                { icon: "✦", text: "Resonating with your astrological identity" },
                                { icon: "✦", text: "Symbols of luck, strength & prosperity" },
                                { icon: "✦", text: "Aligned with your Rasi for spiritual harmony" },
                            ].map((item) => (
                                <div key={item.text} className="flex items-start gap-5 group">
                                    <span className="text-[#BF953F] text-lg mt-0.5 transition-transform group-hover:rotate-45 duration-500 shrink-0">
                                        {item.icon}
                                    </span>
                                    <p className="text-white/40 text-sm uppercase tracking-[0.3em] font-bold leading-relaxed">
                                        {item.text}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Gold separator */}
            <div className="h-px bg-gradient-to-r from-transparent via-[#BF953F]/20 to-transparent" />

            {/* ══════════════════════════════════════════
          3. CRAFT — Bossly Curation
      ══════════════════════════════════════════ */}
            <section className="py-32 px-6 lg:px-20 border-t border-white/[0.03]">
                <div className="max-w-7xl mx-auto">
                    <div
                        ref={addRef}
                        className="opacity-0 translate-y-10 transition-all duration-1000 mb-20 max-w-3xl"
                    >
                        <p className="text-[10px] uppercase tracking-[0.6em] text-[#BF953F] font-bold mb-6 opacity-80">
                            The Craft
                        </p>
                        <h2
                            className="font-serif font-black italic tracking-tighter text-white leading-[0.9] mb-8"
                            style={{ fontSize: "clamp(2rem, 5vw, 3.8rem)" }}
                        >
                            Raised with<br />Dedication
                        </h2>
                        <p className="text-white/55 text-base leading-loose font-sans">
                            Our fish are raised with dedication, proper care, and a focus on every detail that
                            makes a Flowerhorn truly exceptional — ensuring each one reflects both aesthetic
                            beauty and symbolic energy.
                        </p>
                    </div>

                    {/* Four craft pillars */}
                    <div
                        ref={addRef}
                        className="opacity-0 translate-y-10 transition-all duration-1000 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#BF953F]/10"
                    >
                        {[
                            { label: "Health", desc: "Every fish undergoes rigorous health screening before joining our collection." },
                            { label: "Coloration", desc: "Rich, vivid colour patterns selected for maximum visual and symbolic impact." },
                            { label: "Pearling", desc: "Premium pearl-scale development that elevates both beauty and spiritual resonance." },
                            { label: "Kok", desc: "Prominent nuchal hump development — the hallmark of a true Boss-grade Flowerhorn." },
                        ].map((item, i) => (
                            <div
                                key={item.label}
                                className="bg-[#05070a] p-10 group hover:bg-[#080a0d] transition-colors duration-500"
                                style={{ transitionDelay: `${i * 80}ms` }}
                            >
                                <p className="text-[10px] uppercase tracking-[0.5em] text-[#BF953F] font-bold mb-4">{item.label}</p>
                                <div className="h-px w-0 group-hover:w-full bg-[#BF953F]/40 transition-all duration-700 mb-6" />
                                <p className="text-white/35 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════
          4. MISSION — Full-bleed statement
      ══════════════════════════════════════════ */}
            <section className="py-32 px-6 lg:px-20 border-t border-white/[0.03] relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(191,149,63,0.05)_0%,transparent_70%)] pointer-events-none" />
                <div
                    ref={addRef}
                    className="opacity-0 translate-y-10 transition-all duration-1000 max-w-4xl mx-auto text-center space-y-10"
                >
                    <p className="text-[10px] uppercase tracking-[0.6em] text-[#BF953F] font-bold opacity-80">
                        Our Mission
                    </p>
                    <blockquote
                        className="font-serif italic text-[#FBF5E9] leading-tight tracking-tighter"
                        style={{ fontSize: "clamp(1.8rem, 4.5vw, 3.2rem)" }}
                    >
                        "To bring together astrology, spirituality, and premium aquatics in a meaningful way —
                        because sometimes, the right fish is not just chosen.
                    </blockquote>
                    <p
                        className="font-serif font-black italic text-[#BF953F]"
                        style={{ fontSize: "clamp(1.8rem, 4.5vw, 3.2rem)" }}
                    >
                        It is written in the stars."
                    </p>
                    <div className="h-px w-32 mx-auto bg-gradient-to-r from-transparent via-[#BF953F]/50 to-transparent" />
                    <div className="flex items-center justify-center gap-3">
                        <span className="text-[#BF953F] text-2xl">✨</span>
                        <p className="text-white/40 text-xs uppercase tracking-[0.5em] font-bold">
                            Astrology · Spirituality · Premium Aquatics
                        </p>
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════
          5. CTA — Meet Your Destiny
      ══════════════════════════════════════════ */}
            <section className="py-32 px-6 border-t border-white/[0.03]">
                <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div
                        ref={addRef}
                        className="opacity-0 translate-y-10 transition-all duration-1000 space-y-6"
                    >
                        <p className="text-[10px] uppercase tracking-[0.6em] text-[#BF953F] font-bold opacity-80">
                            More Than a Purchase
                        </p>
                        <h2
                            className="font-serif font-black italic tracking-tighter text-white leading-[0.9]"
                            style={{ fontSize: "clamp(2rem, 5vw, 3.8rem)" }}
                        >
                            A Personal<br />
                            <span className="text-[#BF953F]">Connection.</span>
                        </h2>
                        <p className="text-white/55 text-base leading-loose font-sans">
                            We aim to create more than just an aquarium purchase — we create a personal
                            connection between your zodiac and your fish. Whether you seek prosperity,
                            protection, or positive vibrations for your home or workspace, our Zodiac
                            Flowerhorns are chosen to represent destiny, fortune, and individuality.
                        </p>
                    </div>

                    <div
                        ref={addRef}
                        className="opacity-0 translate-y-10 transition-all duration-1000 space-y-6"
                    >
                        <Link href="/zodiac-fish" className="block">
                            <button className="w-full py-6 bg-gradient-to-b from-[#FBF5E9] to-[#BF953F] text-black font-black uppercase tracking-[0.5em] text-[10px] rounded-sm shadow-[0_20px_60px_-15px_rgba(191,149,63,0.4)] hover:shadow-[0_30px_80px_-15px_rgba(191,149,63,0.6)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-500">
                                Meet Your Destiny
                            </button>
                        </Link>
                        <Link href="/contact" className="block">
                            <button className="w-full py-6 border border-[#BF953F]/30 hover:border-[#BF953F] text-[#BF953F] font-black uppercase tracking-[0.5em] text-[10px] rounded-sm transition-all duration-500 hover:bg-[#BF953F]/5">
                                Get in Touch
                            </button>
                        </Link>
                        <p className="text-center text-[9px] uppercase tracking-[0.4em] text-white/15 pt-2">
                            Coimbatore, Tamil Nadu · +91 90876 12000
                        </p>
                    </div>
                </div>
            </section>

        </div>
    );
}