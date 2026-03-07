import type { Metadata } from "next";
import "../styles/tailwind.css";
import Preloader from "@/components/Preloader";
import MobileHeader from "@/components/MobileHeader";

export const metadata: Metadata = {
  title: 'Rasi Horn | Zodiac Oracle',
  description: 'Discover your zodiac-matched guardian fish. Rasi Horn blends astrology and aquatics.',
  icons: {
    icon: [
      { url: '/img/Betta Boss Logo PNG.png', type: 'image/png' },
    ],
    apple: '/img/Betta Boss Logo PNG.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Preloader />
        <MobileHeader />
        {children}
      </body>
    </html>
  );
}
