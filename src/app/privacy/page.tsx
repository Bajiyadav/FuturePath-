import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How FuturePath collects, uses, and protects your data.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <h1 className="text-5xl font-bold">Privacy Policy</h1>
        <p className="mt-4 text-slate-400">Last updated: January 2026</p>

        <div className="mt-12 space-y-8 text-slate-300">
          <section>
            <h2 className="text-2xl font-bold text-white">1. Information We Collect</h2>
            <p className="mt-4 leading-7">
              We collect information you provide directly to us, such as when you
              create an account, complete your profile, take assessments, or book
              mentor sessions. This may include your name, email, institution,
              career goals, skills, and payment information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white">2. How We Use Your Information</h2>
            <p className="mt-4 leading-7">
              We use your information to provide and improve our services, match
              you with relevant mentors, generate AI-powered career road maps, send
              you updates, and respond to your inquiries.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white">3. Information Sharing</h2>
            <p className="mt-4 leading-7">
              We do not sell your personal information. We share your information
              only with mentors you book sessions with, and with service providers
              who help us operate the platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white">4. Data Security</h2>
            <p className="mt-4 leading-7">
              We implement industry-standard security measures to protect your
              personal information, including encryption in transit and at rest.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white">5. Your Rights</h2>
            <p className="mt-4 leading-7">
              You have the right to access, correct, or delete your personal
              information at any time through your account settings. Contact us
              at support@futurepath.ai for assistance.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white">6. Contact Us</h2>
            <p className="mt-4 leading-7">
              If you have any questions about this Privacy Policy, please contact
              us at support@futurepath.ai.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
