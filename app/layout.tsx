import type { Metadata } from "next";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";

/* ═══════════════════════════════════════════════════════
   Root Layout — Robert M. Cain Architect
   Sets up global fonts, metadata, and Lenis smooth scroll.
   ═══════════════════════════════════════════════════════ */

export const metadata: Metadata = {
  title: "Robert M. Cain Architect | Award-Winning Architecture in Atlanta",
  description:
    "Award-winning architectural practice founded in 1989. Specializing in sustainable modern design with over 100 design awards, including Georgia's first LEED Platinum residence.",
  keywords: [
    "architect",
    "Atlanta architect",
    "modern architecture",
    "sustainable design",
    "LEED Platinum",
    "Robert M. Cain",
    "luxury homes",
    "contemporary architecture",
  ],
  openGraph: {
    title: "Robert M. Cain Architect | Atlanta",
    description:
      "Award-winning sustainable architecture. Over 100 design awards. Georgia's first LEED Platinum home.",
    type: "website",
    locale: "en_US",
    url: "https://www.robertmcain.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        {/* Preconnect to font CDN — eliminates DNS/TLS latency */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
