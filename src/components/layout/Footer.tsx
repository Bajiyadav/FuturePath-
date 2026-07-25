import Link from "next/link";
import { Linkedin, Twitter, Github, Youtube, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const FOOTER_NAV = {
  Platform: [
    { label: "Career Domains", href: "/domains" },
    { label: "Mentors", href: "/mentors" },
    { label: "Success Stories", href: "/about" },
    { label: "Pricing", href: "/contact" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Become a Mentor", href: "/mentors/become" },
    { label: "Careers", href: "/careers" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
} as const;

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://linkedin.com/company/futurepath", icon: Linkedin },
  { label: "Twitter", href: "https://twitter.com/futurepath", icon: Twitter },
  { label: "GitHub", href: "https://github.com/futurepath", icon: Github },
  { label: "YouTube", href: "https://youtube.com/@futurepath", icon: Youtube },
] as const;

const SUPPORT_EMAIL = "support@futurepath.ai";

export default function Footer() {
  const year = new Date().getFullYear();

  // ✅ JSON-LD structured data for organization (helps SEO)
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "FuturePath",
    url: process.env.NEXT_PUBLIC_URL ?? "https://futurepath.ai",
    logo: `${process.env.NEXT_PUBLIC_URL ?? "https://futurepath.ai"}/logo.png`,
    sameAs: SOCIAL_LINKS.map((s) => s.href),
    contactPoint: {
      "@type": "ContactPoint",
      email: SUPPORT_EMAIL,
      contactType: "Customer Support",
      availableLanguage: ["English"],
    },
  };

  return (
    <footer className="border-t border-white/10 bg-slate-950 text-white">
      {/* ✅ SEO: organization schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          {/* ✅ Brand Column */}
          <div>
            <Link
              href="/"
              className="flex items-center gap-3"
              aria-label="FuturePath — go to homepage"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 font-bold">
                FP
              </div>
              <div>
                <h3 className="text-xl font-bold">FuturePath</h3>
                <p className="text-sm text-slate-400">
                  Career Intelligence Platform
                </p>
              </div>
            </Link>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              Helping students and professionals discover
              career opportunities through mentorship,
              AI guidance, skill assessments, and
              personalized roadmaps.
            </p>

            {/* ✅ Social Icons */}
            <ul className="mt-6 flex gap-3" aria-label="Social media">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow us on ${label}`}
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-xl",
                      "border border-white/10 bg-white/5 text-slate-400",
                      "transition-all hover:scale-105 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-white"
                    )}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ✅ Nav Columns */}
          {Object.entries(FOOTER_NAV).map(([heading, links]) => (
            <nav key={heading} aria-label={heading}>
              <h4 className="font-semibold text-white">{heading}</h4>
              <ul className="mt-4 space-y-3 text-sm">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* ✅ Contact Column */}
          <div>
            <h4 className="font-semibold text-white">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li>
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Mail size={14} aria-hidden="true" />
                  {SUPPORT_EMAIL}
                </a>
              </li>
              <li>Global Mentor Network</li>
              <li>24/7 Career Support</li>
            </ul>
          </div>
        </div>

        {/* ✅ Bottom Bar */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-slate-500">
              © {year} FuturePath. All rights reserved.
            </p>
            <ul className="flex flex-wrap justify-center gap-6 text-sm text-slate-500">
              {FOOTER_NAV.Legal.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="transition-colors hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
