type StatsGridProps = {
  careerScore: number;
  assessmentsCount: number;
  roadmapsCount: number;
  skillsCount: number;
};

function StatCard({
  title,
  value,
}: {
  title: string;
  value: number | string;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <p className="text-sm text-slate-400">{title}</p>
      <h3 className="mt-2 text-3xl font-bold text-white">{value}</h3>
    </div>
  );
}

export function StatsGrid({
  careerScore,
  assessmentsCount,
  roadmapsCount,
  skillsCount,
}: StatsGridProps) {
  return (
    <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard title="Career Score" value={careerScore} />
      <StatCard title="Assessments" value={assessmentsCount} />
      <StatCard title="Roadmaps" value={roadmapsCount} />
      <StatCard title="Skills" value={skillsCount} />
    </div>
  );
}