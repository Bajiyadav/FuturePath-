import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join the FuturePath team and help shape the future of career guidance.",
};

const OPEN_ROLES = [
  {
    title: "Senior Full-Stack Engineer",
    department: "Engineering",
    location: "Remote / San Francisco",
    type: "Full-time",
  },
  {
    title: "AI/ML Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
  },
  {
    title: "Product Designer",
    department: "Design",
    location: "Remote / New York",
    type: "Full-time",
  },
  {
    title: "Developer Relations Lead",
    department: "Marketing",
    location: "Remote",
    type: "Full-time",
  },
  {
    title: "Content Marketing Manager",
    department: "Marketing",
    location: "Remote",
    type: "Full-time",
  },
  {
    title: "Customer Success Manager",
    department: "Operations",
    location: "San Francisco",
    type: "Full-time",
  },
];

const PERKS = [
  { title: "Remote-First", description: "Work from anywhere in the world" },
  { title: "Equity", description: "Meaningful ownership in the company" },
  { title: "Health Benefits", description: "Comprehensive medical, dental, vision" },
  { title: "Unlimited PTO", description: "Take the time you need to recharge" },
  { title: "Learning Budget", description: "Annual budget for courses and conferences" },
  { title: "Home Office Stipend", description: "Set up your perfect workspace" },
];

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <div className="inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
            We are hiring
          </div>
          <h1 className="mt-6 text-5xl font-bold">
            Build the Future of Career Intelligence
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-slate-300">
            Join a team of passionate individuals transforming how people
            discover and pursue meaningful careers.
          </p>
        </div>

        <section className="mt-20">
          <h2 className="text-3xl font-bold">Why Work at FuturePath?</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PERKS.map((perk) => (
              <div
                key={perk.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <h3 className="text-xl font-bold">{perk.title}</h3>
                <p className="mt-3 text-slate-400">{perk.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <h2 className="text-3xl font-bold">Open Roles</h2>
          <div className="mt-8 space-y-4">
            {OPEN_ROLES.map((role) => (
              <div
                key={role.title}
                className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-blue-500/40 md:flex-row md:items-center"
              >
                <div>
                  <h3 className="text-xl font-bold">{role.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-3 text-sm text-slate-400">
                    <span>{role.department}</span>
                    <span>·</span>
                    <span>{role.location}</span>
                    <span>·</span>
                    <span>{role.type}</span>
                  </div>
                </div>
                <Link
                  href={`/careers/apply?role=${encodeURIComponent(role.title)}`}
                  className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold transition hover:bg-blue-700"
                >
                  Apply
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20 rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 p-12 text-center">
          <h2 className="text-3xl font-bold">Don&apos;t see your role?</h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">
            We&apos;re always looking for talented people. Send us your resume
            and we&apos;ll be in touch when a matching role opens up.
          </p>
          <a
            href="mailto:careers@futurepath.ai"
            className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700"
          >
            Email Us
          </a>
        </section>
      </div>
    </main>
  );
}
