"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Float, FadeUp } from "@/components/ui/animations";

const features = [
  "Resume Optimization",
  "AI Career Roadmap",
  "Mentor Matching",
  "Skill Gap Analysis",
];

export default function CareerReadinessCard() {
  return (
    <Float>
      <FadeUp delay={0.2}>
        <div className="relative">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">
                  AI Assessment
                </p>

                <h3 className="mt-2 text-2xl font-bold">
                  Career Readiness
                </h3>
              </div>

              <span className="rounded-full bg-emerald-500/20 px-4 py-2 text-sm font-semibold text-emerald-400">
                Excellent
              </span>
            </div>

            <div className="mb-4 flex items-end justify-between">
              <span className="text-slate-400">
                Progress
              </span>

              <span className="text-5xl font-extrabold text-white">
                82%
              </span>
            </div>

            <div className="mb-10 h-3 overflow-hidden rounded-full bg-slate-800">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "82%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.5 }}
                className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-500 to-indigo-600"
              />
            </div>

            <div className="space-y-4">
              {features.map((feature) => (
                <motion.div
                  key={feature}
                  whileHover={{
                    scale: 1.03,
                    x: 8,
                  }}
                  transition={{ duration: 0.2 }}
                  className="flex cursor-pointer items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-blue-500/40 hover:bg-white/10"
                >
                  <CheckCircle2 className="h-5 w-5 text-cyan-400" />

                  <span className="font-medium">
                    {feature}
                  </span>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </FadeUp>
    </Float>
  );
}