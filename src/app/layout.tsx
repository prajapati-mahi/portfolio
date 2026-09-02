import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Caveat } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-handwriting",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: "#0d0e12",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://mahiprajapati.dev"),
  title: "Mahi Prajapati — Full-Stack Developer & AI Builder",
  description:
    "Portfolio of Mahi Prajapati — Computer Science undergraduate at VIT Bhopal focused on Full-Stack Engineering, Distributed Systems, AI/ML, and building real-world products.",
  authors: [{ name: "Mahi Prajapati", url: "https://github.com/prajapati-mahi" }],
  keywords: [
    "Mahi Prajapati",
    "Full-Stack Developer",
    "AI/ML Engineer",
    "Explainable AI",
    "VIT Bhopal",
    "Software Engineer"
  ],
  openGraph: {
    title: "Mahi Prajapati — Full-Stack Developer & AI Builder",
    description:
      "Crafting high-impact web apps, distributed backends, and explainable AI pipelines.",
    url: "https://github.com/prajapati-mahi",
    siteName: "Mahi Prajapati",
    images: [
      {
        url: "/images/portrait-cutout.png",
        width: 600,
        height: 780,
        alt: "Mahi Prajapati"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Mahi Prajapati — Full-Stack Developer & AI Builder",
    description: "Building intelligent products with code, data & AI.",
    images: ["/images/portrait-cutout.png"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${caveat.variable} antialiased bg-[#0e0f14] text-[#f3f4f6] min-h-screen selection:bg-amber-400/30 selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
