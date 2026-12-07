import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/data/site";
import "./globals.css";

const instrumentSerif = localFont({
  src: [
    {
      path: "../fonts/instrument-serif-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/instrument-serif-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-serif",
  display: "swap",
});

const plusJakartaSans = localFont({
  src: "../fonts/plus-jakarta-sans.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "../fonts/jetbrains-mono.woff2",
  weight: "400 500",
  style: "normal",
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050507" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://prajapati-mahi.github.io"),
  title: `${siteConfig.name} — ${siteConfig.roleLine}`,
  description: siteConfig.hero.summary,
  authors: [{ name: siteConfig.name, url: siteConfig.contact.github }],
  keywords: [
    "Mahi",
    "VIT Bhopal",
    "MERN Stack",
    "Competitive Programming C++",
    "Applied Machine Learning",
    "LightGBM",
    "Explainable AI",
    "Software Engineer Portfolio",
  ],
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.roleLine}`,
    description: siteConfig.hero.summary,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: siteConfig.photo.src,
        width: 800,
        height: 960,
        alt: siteConfig.photo.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.roleLine}`,
    description: siteConfig.hero.summary,
    images: [siteConfig.photo.src],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased min-h-screen">{children}</body>
    </html>
  );
}
