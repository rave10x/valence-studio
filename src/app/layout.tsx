import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { SITE_CONFIG } from "@/config/site";
import { SmoothScrollProvider } from "@/components/animations/smooth-scroll-provider";
import { CustomCursor } from "@/components/animations/custom-cursor";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} — Creative Web Development & Digital Experience Studio`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  openGraph: {
    title: `${SITE_CONFIG.name} — Creative Web Development Studio`,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.legalName,
    type: "website",
    images: [
      {
        url: "/images/hero-abstract-3d.webp",
        width: 1600,
        height: 900,
        alt: "Valence Digital Studio abstract 3D sculpture",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — Creative Web Development Studio`,
    description: SITE_CONFIG.description,
    images: ["/images/hero-abstract-3d.webp"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-[100dvh] bg-[#101110] text-[#F5F5EF] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#C5F36B] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#101110]"
        >
          Skip to content
        </a>
        <SmoothScrollProvider>
          <CustomCursor />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
