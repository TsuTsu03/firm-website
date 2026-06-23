import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vertex Builders — Building the Philippines' Landmarks",
  description:
    "Vertex Builders is a PCAB Licensed AAA general contractor delivering residential, commercial, industrial and design-build projects across the Philippines. On-time, on-budget, zero-accident.",
  keywords: [
    "construction company Philippines",
    "PCAB licensed contractor",
    "general contractor Manila",
    "design-build Philippines",
    "commercial construction",
  ],
  openGraph: {
    title: "Vertex Builders — Building the Philippines' Landmarks",
    description:
      "PCAB Licensed AAA general contractor. 250+ projects delivered nationwide.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${oswald.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
