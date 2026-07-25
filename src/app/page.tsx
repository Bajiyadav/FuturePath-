import { Suspense } from "react";
import type { Metadata } from "next";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import DomainGrid from "@/components/home/DomainGrid";
import FeaturedMentors from "@/components/home/FeaturedMentors";
import TrustedCompanies from "@/components/home/TrustedCompanies";
import HowItWorks from "@/components/home/HowItWorks";
import Testimonials from "@/components/home/Testimonials";
import CTASection from "@/components/home/CTASection";

import { SectionSkeleton } from "@/components/ui/Skeleton";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";

// ✅ SEO: rich metadata for the homepage
export const metadata: Metadata = {
  title: "FuturePath — AI Career Intelligence Platform",
  description:
    "Discover the right career path, connect with elite mentors, and receive personalized AI-powered guidance to accelerate your professional growth.",
  keywords: [
    "career guidance",
    "AI career platform",
    "mentorship",
    "career roadmap",
    "skill development",
  ],
  openGraph: {
    type: "website",
    title: "FuturePath — AI Career Intelligence Platform",
    description:
      "Discover the right career path, connect with elite mentors, and receive personalized AI-powered guidance.",
    siteName: "FuturePath",
  },
  twitter: {
    card: "summary_large_image",
    title: "FuturePath — AI Career Intelligence Platform",
    description:
      "Discover the right career path, connect with elite mentors, and receive personalized AI-powered guidance.",
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function Home() {
  return (
    <>
      {/* ✅ Fire page-view analytics on mount (client component) */}
      <AnalyticsTracker />

      <Navbar />

      <main>
        <Hero />

        {/* ✅ Suspense fallback for any data-fetching section */}
        <Suspense fallback={<SectionSkeleton />}>
          <TrustedCompanies />
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <Stats />
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <DomainGrid />
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <FeaturedMentors />
        </Suspense>

        <HowItWorks />
        <Testimonials />
        <CTASection />
      </main>

      <Footer />
    </>
  );
}
