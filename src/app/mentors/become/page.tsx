import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Become a Mentor",
  description: "Join FuturePath as a mentor and help students succeed.",
};

export default function BecomeMentorPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <h1 className="text-5xl font-bold">Become a Mentor</h1>
        <p className="mt-4 text-xl text-slate-300">
          Share your expertise and guide the next generation of professionals.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-bold">1. Apply</h3>
            <p className="mt-3 text-slate-400">
              Submit your application with your professional background and
              areas of expertise.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-bold">2. Get Verified</h3>
            <p className="mt-3 text-slate-400">
              Our team reviews your profile and verifies your credentials.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-bold">3. Start Mentoring</h3>
            <p className="mt-3 text-slate-400">
              Set your availability and start connecting with motivated mentees.
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 p-8">
          <h2 className="text-2xl font-bold">Ready to Get Started?</h2>
          <p className="mt-3 text-slate-300">
            Join 55,000+ industry experts making an impact on FuturePath.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/signup?role=mentor"
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700"
            >
              Apply Now
            </Link>
            <Link
              href="/mentors"
              className="rounded-xl border border-white/10 px-6 py-3 font-semibold transition hover:bg-white/5"
            >
              Browse Mentors
            </Link>
          </div>
        </div>

        <section className="mt-16">
          <h2 className="text-3xl font-bold">Why Mentor on FuturePath?</h2>
          <ul className="mt-6 space-y-4 text-slate-300">
            <li className="flex items-start gap-3">
              <span className="mt-1 text-blue-400">+</span>
              <span>Earn income by sharing your expertise on your own schedule</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-blue-400">+</span>
              <span>Reach motivated students and professionals worldwide</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-blue-400">+</span>
              <span>Make a meaningful impact on the next generation</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-blue-400">+</span>
              <span>Build your personal brand and professional network</span>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
