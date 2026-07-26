"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AssessmentPage() {
  const router = useRouter();

  useEffect(() => {
    fetch("/api/feature-completions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ feature: "skill_gap" }),
    }).then(() => {
      router.push("/student");
    });
  }, [router]);

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-4xl p-8">
        <h1 className="text-3xl font-bold">Skill Gap Analysis</h1>
        <p className="mt-4 text-slate-400">Marking as complete...</p>
      </div>
    </main>
  );
}
