// src/components/ui/Skeleton.tsx
import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn("animate-pulse rounded-lg bg-slate-800/60", className)}
    />
  );
}

export function SectionSkeleton() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse px-6 py-20">
      <div className="mb-6 h-8 w-64 rounded-lg bg-slate-800/60" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-48 rounded-2xl bg-slate-800/60" />
        ))}
      </div>
    </div>
  );
}

export function DashboardSkeleton({
  variant = "banner",
}: {
  variant?: "banner" | "grid" | "sessions";
}) {
  if (variant === "banner") {
    return (
      <div className="animate-pulse rounded-3xl border border-white/10 bg-white/5 p-8">
        <div className="h-7 w-1/3 rounded bg-slate-800" />
        <div className="mt-4 h-4 w-2/3 rounded bg-slate-800" />
        <div className="mt-6 h-3 w-full rounded-full bg-slate-800" />
      </div>
    );
  }
  return <SectionSkeleton />;
}
