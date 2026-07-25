import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import Providers from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_URL ?? "https://futurepath.ai";

// ✅ SEO: rich, indexable metadata
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "FuturePath — AI Career Intelligence Platform",
    template: "%s | FuturePath",
  },
  description:
    "Discover the right career path, connect with elite mentors, and receive personalized AI-powered guidance to accelerate your professional growth.",
  keywords: [
    "career guidance",
    "AI career platform",
    "mentorship",
    "career roadmap",
    "skill assessment",
    "career intelligence",
  ],
  authors: [{ name: "FuturePath" }],
  creator: "FuturePath",
  publisher: "FuturePath",
  applicationName: "FuturePath",
  category: "education",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "FuturePath",
    title: "FuturePath — AI Career Intelligence Platform",
    description:
      "Discover the right career path, connect with elite mentors, and receive AI-powered guidance.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "FuturePath — AI Career Intelligence Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FuturePath — AI Career Intelligence Platform",
    description:
      "Discover the right career path, connect with elite mentors, and receive AI-powered guidance.",
    images: ["/og.png"],
    creator: "@futurepath",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

// ✅ Mobile + theme color (separate export in Next 14+)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" }, // slate-950
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background font-sans antialiased">
        {/* ✅ Skip link for keyboard / screen reader users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>

        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
