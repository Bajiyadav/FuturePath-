import type { Metadata } from "next";
import { MentorApplicationForm } from "@/components/mentors/MentorApplicationForm";

export const metadata: Metadata = {
  title: "Apply to Become a Mentor",
  description: "Submit your mentor application to FuturePath.",
};

export default function MentorApplyPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-3xl px-6 py-20">
        <h1 className="text-4xl font-bold">Apply to Become a Mentor</h1>
        <p className="mt-4 text-slate-300">
          Tell us about yourself and your expertise. We review every application
          within 5 business days.
        </p>

        <div className="mt-12">
          <MentorApplicationForm />
        </div>
      </div>
    </main>
  );
}
