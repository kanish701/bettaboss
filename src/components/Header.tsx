"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Image from "next/image";
import headerlogo from "../../public/img/Betta Boss Logo PNG.png";

const navLinks = [
  { href: "/homepage", label: "Heritage" },
  { href: "/zodiac-fish", label: "Zodiac" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    // Desktop only — mobile handled by MobileHeader
    <header
      className={`hidden lg:block fixed top-0 left-0 right-0 z-[500] transition-all duration-500 ease-in-out ${scrolled
        ? "py-3 bg-[#05070a]/80 backdrop-blur-md"
        : "py-6 bg-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto px-10 flex items-center justify-between">

        {/* ── LOGO ── */}
        <Link href="/homepage" className="relative z-[510] flex items-center group">
          <div className="relative w-16 h-16 lg:w-20 lg:h-20 transition-transform duration-500 group-hover:scale-105">
            <Image
              src={headerlogo}
              alt="Rasi Horn Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
        </Link>

        {/* ── DESKTOP NAV PILL ── */}
        <nav className="flex items-center gap-2 bg-white/[0.03] border border-white/10 rounded-full p-1.5 backdrop-blur-lg">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-6 py-2 rounded-full text-[11px] uppercase tracking-[0.2em] font-bold transition-all duration-300 ${isActive
                  ? "bg-[#BF953F] text-black"
                  : "text-white/60 hover:text-white hover:bg-white/5"
                  }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* ── CTA ── */}
        <a
          href="https://wa.me/919087612000"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] font-bold uppercase tracking-widest text-[#BF953F] border border-[#BF953F]/30 px-5 py-2.5 rounded-full hover:bg-[#BF953F] hover:text-black transition-all duration-300"
        >
          Inquire
        </a>
      </div>
    </header>
  );
}