import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#090a10",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://mahiprajapati.dev"),
  title: "Mahi Prajapati | Full-Stack Developer & AI Enthusiast",
  description:
    "Portfolio of Mahi Prajapati — Computer Science undergraduate focused on full-stack engineering, backend systems, AI/ML, and building products that solve real problems.",
  authors: [{ name: "Mahi Prajapati", url: "https://github.com/prajapati-mahi" }],
  keywords: [
    "Mahi Prajapati",
    "Full-Stack Developer",
    "AI/ML Engineer",
    "Explainable AI",
    "PostgreSQL",
    "React",
    "Next.js",
    "Node.js",
    "XGBoost",
    "TreeSHAP",
    "VIT Bhopal"
  ],
  openGraph: {
    title: "Mahi Prajapati | Full-Stack Developer & AI Enthusiast",
    description:
      "Computer Science undergraduate focused on full-stack engineering, backend systems, AI/ML, and building products that solve real problems.",
    url: "https://github.com/prajapati-mahi",
    siteName: "Mahi Prajapati Portfolio",
    images: [
      {
        url: "/images/portrait.jpg",
        width: 800,
        height: 1000,
        alt: "Mahi Prajapati — Developer Portfolio"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Mahi Prajapati | Full-Stack Developer & AI Enthusiast",
    description:
      "Building intelligent products with code, data & AI. Full-Stack Developer & Problem Solver.",
    images: ["/images/portrait.jpg"]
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#090a10] text-[#f1f5f9] min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
