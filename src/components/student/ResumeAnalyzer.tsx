"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Upload,
  FileText,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Loader2,
  TrendingUp,
  Mail,
  Phone,
  Github,
  Globe,
} from "lucide-react";
import type { ResumeAnalysis } from "@/lib/resume/types";

export default function ResumeAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleAnalyze() {
    if (!file) return;

    setLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const formData = new FormData();
      formData.append("resume", file);

      const res = await fetch("/api/resume/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? "Analysis failed");
      }

      setAnalysis(data.analysis);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  if (analysis) {
    return (
      <AnalysisResult
        analysis={analysis}
        onReset={() => {
          setAnalysis(null);
          setFile(null);
        }}
      />
    );
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600">
          <FileText className="h-5 w-5 text-white" />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white">
            Resume Analyzer
          </h2>

          <p className="text-sm text-slate-400">
            Upload your resume for an instant AI-powered audit
          </p>
        </div>
      </div>

      <label className="mb-4 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-white/10 bg-slate-950/50 p-8 transition hover:border-blue-500/50">
        <Upload className="mb-2 h-8 w-8 text-slate-400" />

        <p className="text-sm text-slate-300">
          {file ? file.name : "Click to upload PDF, DOCX, or TXT"}
        </p>

        <p className="mt-1 text-xs text-slate-500">Max 5MB</p>

        <input
          type="file"
          accept=".pdf,.docx,.txt"
          className="hidden"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
      </label>

      {error && (
        <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
          <AlertCircle className="h-4 w-4" />
          {error}
        </div>
      )}

      <button
        onClick={handleAnalyze}
        disabled={!file || loading}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] disabled:opacity-50"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Analyzing your resume...
          </>
        ) : (
          <>
            <TrendingUp className="h-4 w-4" />
            Analyze Resume
          </>
        )}
      </button>
    </div>
  );
}

function AnalysisResult({
  analysis,
  onReset,
}: {
  analysis: ResumeAnalysis;
  onReset: () => void;
}) {
  const scoreColor =
    analysis.score >= 80
      ? "text-green-400"
      : analysis.score >= 60
      ? "text-yellow-400"
      : "text-red-400";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">
              Overall Resume Score
            </p>

            <p className={`text-5xl font-bold ${scoreColor}`}>
              {analysis.score}
              <span className="text-2xl text-slate-500">/100</span>
            </p>
          </div>

          <button
            onClick={onReset}
            className="rounded-lg border border-white/10 px-3 py-2 text-sm text-slate-300 transition hover:bg-white/5"
          >
            Analyze another
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat icon={FileText} label="Words" value={analysis.wordCount} />
          <Stat icon={CheckCircle2} label="Skills" value={analysis.skillsFound.length} />
          <Stat icon={TrendingUp} label="Action Verbs" value={analysis.actionVerbCount} />
          <Stat icon={AlertCircle} label="Metrics" value={analysis.quantifiedCount} />
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
        <h3 className="mb-3 text-sm font-semibold text-white">
          Contact Information
        </h3>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          <ContactIcon icon={Mail} label="Email" present={analysis.contact.email} />
          <ContactIcon icon={Phone} label="Phone" present={analysis.contact.phone} />
          <ContactIcon icon={Globe} label="LinkedIn" present={analysis.contact.linkedin} />
          <ContactIcon icon={Github} label="GitHub" present={analysis.contact.github} />
          <ContactIcon icon={FileText} label="Portfolio" present={analysis.contact.portfolio} />
        </div>
      </div>

      {analysis.summary.topPriorities.length > 0 && (
        <div className="rounded-2xl border border-yellow-500/30 bg-yellow-500/5 p-6">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-yellow-300">
            <AlertCircle className="h-4 w-4" />
            Top priorities to fix
          </h3>

          <ul className="space-y-2">
            {analysis.summary.topPriorities.map((priority, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-sm text-slate-300"
              >
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-yellow-400" />
                {priority}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
        <h3 className="mb-3 text-sm font-semibold text-white">
          Detailed Checks ({analysis.summary.passed} passed,{" "}
          {analysis.summary.failed} failed)
        </h3>

        <div className="space-y-2">
          {analysis.checks.map((check) => (
            <div
              key={check.id}
              className="flex items-center justify-between rounded-lg border border-white/5 bg-slate-950/50 p-3"
            >
              <div className="flex items-center gap-3">
                {check.passed ? (
                  <CheckCircle2 className="h-4 w-4 text-green-400" />
                ) : (
                  <XCircle className="h-4 w-4 text-red-400" />
                )}

                <div>
                  <p className="text-sm text-slate-200">{check.label}</p>

                  {check.detail && (
                    <p className="text-xs text-slate-500">{check.detail}</p>
                  )}
                </div>
              </div>

              <span className="text-xs text-slate-500">
                +{check.weight} pts
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-lg border border-white/5 bg-slate-950/50 p-3">
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <Icon className="h-3 w-3" />
        {label}
      </div>

      <p className="mt-1 text-lg font-semibold text-white">
        {value}
      </p>
    </div>
  );
}

function ContactIcon({
  icon: Icon,
  label,
  present,
}: {
  icon: any;
  label: string;
  present: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center gap-1 rounded-lg border p-2 ${
        present
          ? "border-green-500/30 bg-green-500/5 text-green-400"
          : "border-red-500/30 bg-red-500/5 text-red-400"
      }`}
    >
      <Icon className="h-4 w-4" />
      <span className="text-xs">{label}</span>
      <span className="text-[10px]">{present ? "✓" : "✗"}</span>
    </div>
  );
}