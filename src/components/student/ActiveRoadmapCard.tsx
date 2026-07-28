interface ActiveRoadmapCardProps {
  title: string;
  description: string;
}

export function ActiveRoadmapCard({
  title,
  description,
}: ActiveRoadmapCardProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="text-xl font-semibold text-white">
        Active Roadmap
      </h2>

      <div className="mt-6 rounded-xl border border-slate-700 p-5">
        <h3 className="text-lg font-semibold text-white">
          {title}
        </h3>

        <p className="mt-3 text-slate-400">
          {description || "Generate a roadmap to begin your career journey."}
        </p>
      </div>
    </div>
  );
}