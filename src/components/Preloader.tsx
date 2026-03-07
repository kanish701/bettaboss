"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import logo from "../../public/img/Betta Boss Logo PNG.png";

export default function Preloader() {
    const [visible, setVisible] = useState(true);
    const [fadeOut, setFadeOut] = useState(false);

    useEffect(() => {
        // Start fade-out after 1.6s
        const fadeTimer = setTimeout(() => setFadeOut(true), 1600);
        // Fully unmount after fade completes (500ms transition)
        const removeTimer = setTimeout(() => setVisible(false), 2100);
        return () => {
            clearTimeout(fadeTimer);
            clearTimeout(removeTimer);
        };
    }, []);

    if (!visible) return null;

    return (
        <div
            className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#05070a] transition-opacity duration-500 ${fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
                }`}
        >
            {/* Ambient glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#BF953F]/10 blur-[120px] rounded-full" />
            </div>

            {/* Logo */}
            <div className="relative w-28 h-28 mb-8 animate-[preloader-logo_0.8s_ease-out_forwards]">
                <Image
                    src={logo}
                    alt="Rasi Horn"
                    fill
                    className="object-contain"
                    priority
                />
            </div>

            {/* Brand name */}
            <p className="text-[12px] uppercase tracking-[0.8em] text-[#BF953F] font-black mb-10 animate-[preloader-text_1s_0.3s_ease-out_both]">
                Rasi Horn
            </p>

            {/* Progress bar */}
            <div className="w-32 h-px bg-white/10 overflow-hidden relative">
                <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#BF953F] to-[#FBF5E9] animate-[preloader-bar_1.4s_ease-out_forwards]" />
            </div>

            <style jsx global>{`
        @keyframes preloader-logo {
          from { opacity: 0; transform: scale(0.85); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes preloader-text {
          from { opacity: 0; letter-spacing: 1.5em; }
          to   { opacity: 1; letter-spacing: 0.8em; }
        }
        @keyframes preloader-bar {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>
        </div>
    );
}
