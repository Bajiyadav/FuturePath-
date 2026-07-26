// src/components/layout/Footer.tsx
import Link from "next/link";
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
};

// Inline SVG components (no external dependency)
const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const TwitterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const GitHubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

const YouTubeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const MailIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="m22 7-10 5L2 7"/>
  </svg>
);

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://linkedin.com/company/futurepath", icon: LinkedInIcon },
  { label: "Twitter", href: "https://twitter.com/futurepath", icon: TwitterIcon },
  { label: "GitHub", href: "https://github.com/futurepath", icon: GitHubIcon },
  { label: "YouTube", href: "https://youtube.com/@futurepath", icon: YouTubeIcon },
];

const SUPPORT_EMAIL = "support@futurepath.ai";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-3" aria-label="FuturePath home">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 font-bold">
                FP
              </div>
              <div>
                <h3 className="text-xl font-bold">FuturePath</h3>
                <p className="text-sm text-slate-400">Career Intelligence Platform</p>
              </div>
            </Link>
            <p className="mt-5 text-sm leading-7 text-slate-400">
              Helping students and professionals discover career opportunities
              through mentorship, AI guidance, skill assessments, and personalized roadmaps.
            </p>
            <ul className="mt-6 flex gap-3" aria-label="Social media">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={"Follow us on " + label}
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-xl",
                      "border border-white/10 bg-white/5 text-slate-400",
                      "transition-all hover:scale-105 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-white"
                    )}
                  >
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {Object.entries(FOOTER_NAV).map(([heading, links]) => (
            <nav key={heading} aria-label={heading}>
              <h4 className="font-semibold text-white">{heading}</h4>
              <ul className="mt-4 space-y-3 text-sm">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="text-slate-400 transition-colors hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h4 className="font-semibold text-white">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li>
                <a href={"mailto:" + SUPPORT_EMAIL} className="inline-flex items-center gap-2 transition-colors hover:text-white">
                  <MailIcon />
                  {SUPPORT_EMAIL}
                </a>
              </li>
              <li>Global Mentor Network</li>
              <li>24/7 Career Support</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-slate-500">
              {"Copyright " + year + " FuturePath. All rights reserved."}
            </p>
            <ul className="flex flex-wrap justify-center gap-6 text-sm text-slate-500">
              {FOOTER_NAV.Legal.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="transition-colors hover:text-white">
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
