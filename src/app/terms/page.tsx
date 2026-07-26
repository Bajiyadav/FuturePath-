import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms and conditions for using FuturePath.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <h1 className="text-5xl font-bold">Terms of Service</h1>
        <p className="mt-4 text-slate-400">Last updated: January 2026</p>

        <div className="mt-12 space-y-8 text-slate-300">
          <section>
            <h2 className="text-2xl font-bold text-white">1. Acceptance of Terms</h2>
            <p className="mt-4 leading-7">
              By accessing or using FuturePath, you agree to be bound by these
              Terms of Service. If you do not agree, please do not use the platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white">2. User Accounts</h2>
            <p className="mt-4 leading-7">
              You are responsible for maintaining the security of your account
              and password. FuturePath cannot and will not be liable for any loss
              or damage from your failure to comply with this obligation.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white">3. Acceptable Use</h2>
            <p className="mt-4 leading-7">
              You agree not to use the platform for any unlawful purpose, to
              harass other users, to distribute malware, or to attempt to gain
              unauthorized access to our systems.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white">4. Mentor Services</h2>
            <p className="mt-4 leading-7">
              Mentors are independent professionals. FuturePath facilitates
              connections but is not responsible for the advice or services
              provided by mentors.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white">5. Payment and Refunds</h2>
            <p className="mt-4 leading-7">
              Paid services are billed in advance. Refund requests are handled
              case-by-case. Contact support@futurepath.ai for assistance.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white">6. Termination</h2>
            <p className="mt-4 leading-7">
              We reserve the right to terminate or suspend your account at any
              time for violations of these terms or for any other reason at our
              sole discretion.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white">7. Changes to Terms</h2>
            <p className="mt-4 leading-7">
              We may update these terms from time to time. Continued use of the
              platform after changes constitutes acceptance of the new terms.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
