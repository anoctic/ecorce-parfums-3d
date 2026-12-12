import type { Metadata } from "next";
import { Fraunces, Manrope, Barlow_Condensed } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  weight: ["300", "400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["300", "400", "500", "600", "700"],
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  variable: "--font-barlow-condensed",
  weight: ["700", "800"],
});

export const metadata: Metadata = {
  title: "ÉCORCE — Maison de Parfum · Grasse",
  description:
    "Ten extraits distilled from bark, resin & skin. A scroll-driven olfactory showcase from Grasse, France.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} ${barlowCondensed.variable}`}
    >
      <body className="antialiased selection:bg-[#6e1a1e] selection:text-[#eee4da]">
        {children}
      </body>
    </html>
  );
}
