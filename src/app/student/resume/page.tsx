"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ResumePage() {
  const router = useRouter();

  useEffect(() => {
    // Mark feature as complete
    fetch("/api/feature-completions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ feature: "resume" }),
    }).then(() => {
      router.push("/student");
    });
  }, [router]);

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-4xl p-8">
        <h1 className="text-3xl font-bold">Resume Optimization</h1>
        <p className="mt-4 text-slate-400">Marking as complete...</p>
      </div>
    </main>
  );
}
