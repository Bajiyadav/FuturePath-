import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How FuturePath uses cookies and tracking technologies.",
};

export default function CookiesPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <h1 className="text-5xl font-bold">Cookie Policy</h1>
        <p className="mt-4 text-slate-400">Last updated: January 2026</p>

        <div className="mt-12 space-y-8 text-slate-300">
          <section>
            <h2 className="text-2xl font-bold text-white">What Are Cookies?</h2>
            <p className="mt-4 leading-7">
              Cookies are small text files stored on your device when you visit
              a website. They help us provide you with a better experience.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white">Cookies We Use</h2>
            <ul className="mt-4 space-y-3 leading-7">
              <li>
                <strong className="text-white">Essential cookies:</strong> Required
                for authentication and core platform functionality.
              </li>
              <li>
                <strong className="text-white">Analytics cookies:</strong> Help us
                understand how users interact with the platform so we can improve it.
              </li>
              <li>
                <strong className="text-white">Preference cookies:</strong> Remember
                your settings like theme and language.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white">Managing Cookies</h2>
            <p className="mt-4 leading-7">
              You can control cookies through your browser settings. Blocking
              essential cookies may prevent the platform from working correctly.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white">Contact</h2>
            <p className="mt-4 leading-7">
              Questions about our cookie usage? Email support@futurepath.ai.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
