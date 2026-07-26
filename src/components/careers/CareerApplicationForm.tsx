"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2, CheckCircle2 } from "lucide-react";

type FormData = {
  fullName: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  roleTitle: string;
  coverLetter: string;
};

const INITIAL: FormData = {
  fullName: "",
  email: "",
  phone: "",
  linkedinUrl: "",
  roleTitle: "",
  coverLetter: "",
};

export function CareerApplicationForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialRole = searchParams.get("role") || "";

  const [form, setForm] = useState<FormData>({ ...INITIAL, roleTitle: initialRole });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  function update<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/career-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Submission failed");
      }

      setStatus("success");
      setForm(INITIAL);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/10 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
        <h2 className="mt-4 text-2xl font-bold">Application Submitted!</h2>
        <p className="mt-3 text-slate-300">
          Thank you for applying. Our team will review your application and get
          back to you within 5 business days.
        </p>
        <button
          onClick={() => router.push("/")}
          className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Field
        label="Full Name"
        required
        value={form.fullName}
        onChange={(v) => update("fullName", v)}
        placeholder="Jane Doe"
      />

      <div className="grid gap-6 md:grid-cols-2">
        <Field
          label="Email"
          type="email"
          required
          value={form.email}
          onChange={(v) => update("email", v)}
          placeholder="you@example.com"
        />
        <Field
          label="Phone (optional)"
          type="tel"
          value={form.phone}
          onChange={(v) => update("phone", v)}
          placeholder="+1 (555) 123-4567"
        />
      </div>

      <Field
        label="LinkedIn URL (optional)"
        type="url"
        value={form.linkedinUrl}
        onChange={(v) => update("linkedinUrl", v)}
        placeholder="https://linkedin.com/in/yourprofile"
      />

      <Field
        label="Role You're Applying For"
        required
        value={form.roleTitle}
        onChange={(v) => update("roleTitle", v)}
        placeholder="e.g., Senior Full-Stack Engineer"
      />

      <Textarea
        label="Cover Letter (optional)"
        value={form.coverLetter}
        onChange={(v) => update("coverLetter", v)}
        placeholder="Tell us why you'd be a great fit for this role..."
        rows={6}
      />

      {status === "error" && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          {errorMsg}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 font-semibold transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === "loading" ? (
          <span className="inline-flex items-center justify-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </span>
        ) : (
          "Submit Application"
        )}
      </button>
    </form>
  );
}

function Field({
  label,
  type = "text",
  required,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  type?: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-300">
        {label}
        {required && <span className="ml-1 text-red-400">*</span>}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
      />
    </div>
  );
}

function Textarea({
  label,
  required,
  value,
  onChange,
  placeholder,
  rows = 4,
}: {
  label: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-300">
        {label}
        {required && <span className="ml-1 text-red-400">*</span>}
      </label>
      <textarea
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
      />
    </div>
  );
}
