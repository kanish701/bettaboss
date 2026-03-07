"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Image from "next/image";
import headerlogo from "../../public/img/Betta Boss Logo PNG.png";

const navLinks = [
  { href: "/homepage", label: "Heritage" },
  { href: "/zodiac-fish", label: "Zodiac Oracle" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "unset";
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[500] transition-all duration-500 ease-in-out ${
        scrolled || menuOpen
          ? "py-3 bg-[#05070a]/80 backdrop-blur-md border-b border-white/5"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
        
        {/* ── LOGO ── */}
        <Link
          href="/homepage"
          className="relative z-[510] flex items-center group"
          onClick={() => setMenuOpen(false)}
        >
          <div className="relative w-19 h-19 md:w-20 md:h-20 transition-transform duration-500 group-hover:scale-105">
            <Image
              src={headerlogo}
              alt="Betta Boss Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
        </Link>

        {/* ── DESKTOP NAV ── */}
        <nav className="hidden lg:flex items-center gap-2 bg-white/[0.03] border border-white/10 rounded-full p-1.5 backdrop-blur-lg">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-6 py-2 rounded-full text-[11px] uppercase tracking-[0.2em] font-bold transition-all duration-300 ${
                  isActive 
                    ? "bg-[#BF953F] text-black" 
                    : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* ── CTA + HAMBURGER ── */}
        <div className="flex items-center gap-6 z-[510]">
          <a
            href="https://wa.me/919087612000"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:block text-[10px] font-bold uppercase tracking-widest text-[#BF953F] border border-[#BF953F]/30 px-5 py-2.5 rounded-full hover:bg-[#BF953F] hover:text-black transition-all duration-300"
          >
            Inquire
          </a>

          {/* Hamburger Icon */}
          <button
            className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 group"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
          >
            <span className={`h-0.5 bg-[#BF953F] transition-all duration-300 ${menuOpen ? "w-6 rotate-45 translate-y-2" : "w-6"}`} />
            <span className={`h-0.5 bg-[#BF953F] transition-all duration-300 ${menuOpen ? "opacity-0" : "w-4 self-end group-hover:w-6"}`} />
            <span className={`h-0.5 bg-[#BF953F] transition-all duration-300 ${menuOpen ? "w-6 -rotate-45 -translate-y-2" : "w-6"}`} />
          </button>
        </div>
      </div>

      {/* ── MOBILE MENU OVERLAY ── */}
      <div
        className={`fixed inset-0 bg-[#05070a] z-[450] flex flex-col items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          menuOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {/* Subtle Background Texture */}
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_center,#BF953F_0%,transparent_70%)]" />
        
        <nav className="flex flex-col items-center gap-8">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`text-4xl md:text-6xl font-black uppercase tracking-tighter transition-all duration-500 ${
                menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              } ${pathname === link.href ? "text-[#BF953F]" : "text-white hover:text-[#BF953F]"}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {link.label}
            </Link>
          ))}
          
          <a
            href="https://wa.me/919087612000"
            className={`mt-10 px-10 py-4 border-2 border-[#BF953F] text-[#BF953F] font-bold uppercase tracking-widest hover:bg-[#BF953F] hover:text-black transition-all duration-500 ${
                menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: "400ms" }}
          >
            Inquire Now
          </a>
        </nav>
      </div>
    </header>
  );
}