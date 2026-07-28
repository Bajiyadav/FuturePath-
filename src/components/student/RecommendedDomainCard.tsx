interface RecommendedDomainCardProps {
  domain: string;
}

export function RecommendedDomainCard({
  domain,
}: RecommendedDomainCardProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="text-xl font-semibold text-white">
        Recommended Domain
      </h2>

      <div className="mt-6 rounded-xl bg-indigo-600/20 p-6">
        <h3 className="text-2xl font-bold text-indigo-300">
          {domain}
        </h3>

        <p className="mt-3 text-slate-300">
          Based on your latest assessment, this is the domain that best matches
          your interests and strengths.
        </p>
      </div>
    </div>
  );
}