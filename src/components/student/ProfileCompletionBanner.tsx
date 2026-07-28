import Link from "next/link";

type Student = {
  fullName?: string | null;
  phone?: string | null;
  university?: string | null;
  degree?: string | null;
  branch?: string | null;
  graduationYear?: number | null;
  skills?: string[];
  bio?: string | null;
};

interface ProfileCompletionBannerProps {
  student: Student;
}

export function ProfileCompletionBanner({
  student,
}: ProfileCompletionBannerProps) {
  const fields = [
    student.fullName,
    student.phone,
    student.university,
    student.degree,
    student.branch,
    student.graduationYear,
    student.bio,
  ];

  const completed =
    fields.filter(Boolean).length + (student.skills?.length ? 1 : 0);

  const total = fields.length + 1;

  const percentage = Math.round((completed / total) * 100);

  if (percentage >= 100) return null;

  return (
    <div className="mb-8 rounded-2xl border border-amber-500/20 bg-amber-500/10 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">
            Complete Your Profile
          </h2>

          <p className="mt-2 text-sm text-slate-300">
            Your profile is {percentage}% complete.
          </p>

          <div className="mt-4 h-2 w-full rounded-full bg-slate-700">
            <div
              className="h-2 rounded-full bg-amber-400"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        <Link
          href="/student/profile"
          className="rounded-lg bg-amber-500 px-4 py-2 font-medium text-black hover:bg-amber-400"
        >
          Complete Profile
        </Link>
      </div>
    </div>
  );
}