interface ProfileSummaryProps {
  student: {
    fullName?: string | null;
    phone?: string | null;
    university?: string | null;
    degree?: string | null;
    branch?: string | null;
    graduationYear?: number | null;
    bio?: string | null;
    skills?: string[];
  };
  userName?: string | null;
  userEmail: string;
}

export function ProfileSummary({
  student,
  userName,
  userEmail,
}: ProfileSummaryProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="mb-6 text-2xl font-semibold text-white">
        Profile Summary
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-sm text-slate-400">Name</p>
          <p className="text-white">
            {student.fullName || userName || "Not Provided"}
          </p>
        </div>

        <div>
          <p className="text-sm text-slate-400">Email</p>
          <p className="text-white">{userEmail}</p>
        </div>

        <div>
          <p className="text-sm text-slate-400">Phone</p>
          <p className="text-white">
            {student.phone || "Not Provided"}
          </p>
        </div>

        <div>
          <p className="text-sm text-slate-400">University</p>
          <p className="text-white">
            {student.university || "Not Provided"}
          </p>
        </div>

        <div>
          <p className="text-sm text-slate-400">Degree</p>
          <p className="text-white">
            {student.degree || "Not Provided"}
          </p>
        </div>

        <div>
          <p className="text-sm text-slate-400">Branch</p>
          <p className="text-white">
            {student.branch || "Not Provided"}
          </p>
        </div>

        <div>
          <p className="text-sm text-slate-400">Graduation Year</p>
          <p className="text-white">
            {student.graduationYear || "Not Provided"}
          </p>
        </div>

        <div>
          <p className="text-sm text-slate-400">Skills</p>
          <p className="text-white">
            {student.skills?.length
              ? student.skills.join(", ")
              : "No Skills Added"}
          </p>
        </div>
      </div>

      {student.bio && (
        <div className="mt-6">
          <p className="text-sm text-slate-400">Bio</p>
          <p className="mt-2 text-slate-300">{student.bio}</p>
        </div>
      )}
    </div>
  );
}