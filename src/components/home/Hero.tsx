"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Float, FadeUp } from "@/components/ui/animations";
import { cn } from "@/lib/utils";

const FEATURES = [
  "Resume Optimization",
  "AI Career Roadmap",
  "Mentor Matching",
  "Skill Gap Analysis",
] as const;

const READINESS_SCORE = 82;

export default function CareerReadinessCard() {
  return (
    <Float>
      <FadeUp delay={0.2}>
        <div className="relative">
          <div
            role="region"
            aria-label="Career readiness assessment"
            className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            {/* ✅ Header */}
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">AI Assessment</p>
                <h3 className="mt-2 text-2xl font-bold">Career Readiness</h3>
              </div>
              <span className="rounded-full bg-emerald-500/20 px-4 py-2 text-sm font-semibold text-emerald-400">
                Excellent
              </span>
            </div>

            {/* ✅ Progress + Score */}
            <div className="mb-4 flex items-end justify-between">
              <span className="text-slate-400">Progress</span>
              <span
                className="text-5xl font-extrabold text-white"
                aria-label={`${READINESS_SCORE} percent ready`}
              >
                {READINESS_SCORE}%
              </span>
            </div>

            <div
              className="mb-10 h-3 overflow-hidden rounded-full bg-slate-800"
              role="progressbar"
              aria-valuenow={READINESS_SCORE}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Career readiness progress"
            >
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${READINESS_SCORE}%` }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-500 to-indigo-600"
              />
            </div>

            {/* ✅ Feature List */}
            <ul className="space-y-4" role="list">
              {FEATURES.map((feature, i) => (
                <motion.li
                  key={feature}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  whileHover={{ scale: 1.03, x: 8 }}
                  className="group flex cursor-pointer items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-blue-500/40 hover:bg-white/10"
                >
                  <CheckCircle2
                    className={cn(
                      "h-5 w-5 text-cyan-400 transition-transform",
                      "group-hover:scale-110"
                    )}
                    aria-hidden="true"
                  />
                  <span className="font-medium">{feature}</span>

                  {/* ✅ Subtle hover affordance */}
                  <span
                    className="ml-auto text-slate-500 opacity-0 transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </FadeUp>
    </Float>
  );
}
