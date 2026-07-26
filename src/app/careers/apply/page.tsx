import type { Metadata } from "next";
import { CareerApplicationForm } from "@/components/careers/CareerApplicationForm";

export const metadata: Metadata = {
  title: "Apply for a Role",
  description: "Submit your application to join the FuturePath team.",
};

export default function CareerApplyPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-3xl px-6 py-20">
        <h1 className="text-4xl font-bold">Apply for a Role</h1>
        <p className="mt-4 text-slate-300">
          Tell us about yourself and the role you&apos;re interested in. We
          review every application within 5 business days.
        </p>

        <div className="mt-12">
          <CareerApplicationForm />
        </div>
      </div>
    </main>
  );
}
