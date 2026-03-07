"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Image from "next/image";
import logo from "../../public/img/Betta Boss Logo PNG.png";

const navLinks = [
    { href: "/homepage", label: "Heritage" },
    { href: "/zodiac-fish", label: "Zodiac" },
    { href: "/about", label: "About" },
];

export default function MobileHeader() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [open]);

    return (
        <>
            {/* ── TOP BAR (mobile only) ── */}
            <header
                className={`lg:hidden fixed top-0 left-0 right-0 z-[500] transition-all duration-500 ${scrolled || open
                        ? "py-2 bg-[#05070a]/90 backdrop-blur-xl"
                        : "py-3 bg-transparent"
                    }`}
            >
                <div className="flex items-center justify-between px-4">

                    {/* Logo */}
                    <Link href="/homepage" onClick={() => setOpen(false)} className="relative z-[510]">
                        <div className="relative w-14 h-14">
                            <Image src={logo} alt="Rasi Horn" fill className="object-contain" priority />
                        </div>
                    </Link>

                    {/* Right side: Inquire + Hamburger */}
                    <div className="flex items-center gap-3 relative z-[510]">
                        <a
                            href="https://wa.me/919087612000"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[9px] font-black uppercase tracking-[0.4em] text-[#BF953F] border border-[#BF953F]/30 px-3 py-2 rounded-full hover:bg-[#BF953F] hover:text-black transition-all duration-300"
                        >
                            Inquire
                        </a>

                        {/* Hamburger */}
                        <button
                            onClick={() => setOpen((o) => !o)}
                            aria-label="Toggle menu"
                            suppressHydrationWarning
                            className="w-10 h-10 flex flex-col justify-center items-center gap-[6px] group"
                        >
                            <span className={`block h-[1.5px] bg-[#BF953F] transition-all duration-400 ${open ? "w-6 rotate-45 translate-y-[7.5px]" : "w-6"}`} />
                            <span className={`block h-[1.5px] bg-[#BF953F] transition-all duration-400 ${open ? "opacity-0 scale-x-0" : "w-4 group-hover:w-6"}`} />
                            <span className={`block h-[1.5px] bg-[#BF953F] transition-all duration-400 ${open ? "w-6 -rotate-45 -translate-y-[7.5px]" : "w-6"}`} />
                        </button>
                    </div>
                </div>
            </header>

            {/* ── FULLSCREEN OVERLAY ── */}
            <div
                className={`lg:hidden fixed inset-0 z-[490] bg-[#05070a] flex flex-col transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${open ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-4 pointer-events-none"
                    }`}
            >
                {/* Subtle radial glow */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(191,149,63,0.07)_0%,transparent_70%)] pointer-events-none" />

                {/* Nav links — centered vertically */}
                <nav className="flex-1 flex flex-col items-center justify-center gap-2 px-6">
                    {navLinks.map((link, i) => {
                        const active = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                style={{ transitionDelay: open ? `${i * 80 + 80}ms` : "0ms" }}
                                className={`w-full text-center py-6 text-3xl font-black uppercase tracking-tighter font-serif italic border-b border-white/5 transition-all duration-500 ${open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                                    } ${active ? "text-[#BF953F]" : "text-white hover:text-[#BF953F]"}`}
                            >
                                {link.label}
                                {active && (
                                    <span className="block mx-auto mt-1 w-8 h-px bg-[#BF953F]" />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom CTA */}
                <div
                    style={{ transitionDelay: open ? "340ms" : "0ms" }}
                    className={`px-6 pb-12 transition-all duration-500 ${open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                        }`}
                >
                    <a
                        href="https://wa.me/919087612000"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-center gap-4 w-full py-5 border-2 border-[#BF953F]/40 text-[#BF953F] text-[10px] font-black uppercase tracking-[0.5em] hover:bg-[#BF953F] hover:text-black transition-all duration-500"
                    >
                        Inquire on WhatsApp
                    </a>
                    <p className="text-center text-white/20 text-[9px] uppercase tracking-widest mt-4 font-sans">
                        Rasi Horn — Your Fish. Your Fortune.
                    </p>
                </div>
            </div>
        </>
    );
}
