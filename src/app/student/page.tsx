import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
// ✅ Parallel data fetching
async function getDashboardData(userId: string) {
  const student = await prisma.student.findUnique({
    where: { userId },
    include: { user: true },
  });

  if (!student) {
    throw new Error("Student profile not found for this user");
  }

  // ✅ Now run dependent queries in parallel using student.id
  const [assessments, roadmaps, upcomingBookings] = await Promise.all([
    prisma.assessment.findMany({
      where: { studentId: student.id },
      orderBy: { createdAt: "desc" },
    }),
    prisma.roadmap.findMany({
      where: { studentId: student.id },
      orderBy: { createdAt: "desc" },
    }),
    prisma.booking.findMany({
      where: {
        studentId: student.id,
        scheduledAt: { gte: new Date() },
        status: "CONFIRMED",
      },
      include: {
        mentor: { include: { user: true } },
      },
      orderBy: { scheduledAt: "asc" },
      take: 3,
    }),
  ]);

  return { student, assessments, roadmaps, upcomingBookings };
}

export default async function StudentDashboard() {
  // ✅ Step 1: Auth check (with redirect)
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    redirect("/login");
  }

  // ✅ Step 2: Load that user's data
  const { student, assessments, roadmaps, upcomingBookings } =
    await getDashboardData(currentUser.id);

  // ✅ Step 3: Safe defaults
  const latestAssessment = assessments[0];
  const latestRoadmap = roadmaps[0];
  const careerScore = latestAssessment?.score ?? 0;
  const recommendedDomain =
    latestAssessment?.recommendedDomains?.[0] || "Not Available";
  const roadmapTitle = latestRoadmap?.title || "No Roadmap Generated";
  const roadmapDescription = latestRoadmap?.description || "";

  // ✅ Profile completion
  const profileFields = [
    student?.institution,
    student?.degree,
    student?.careerGoal,
    student?.linkedinUrl,
    student?.githubUrl,
    student?.skills?.length,
  ];
  const completedFields = profileFields.filter(Boolean).length;
  const profileCompletion = Math.round(
    (completedFields / profileFields.length) * 100
  );

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl p-8">

        {/* HEADER */}
        <div className="mb-10">
          <h1 className="text-5xl font-bold">
            Welcome Back, {currentUser.name || "Student"} 👋
          </h1>
          <p className="mt-3 text-slate-400">
            Track your profile, assessments and roadmap.
          </p>
        </div>

        {/* PROFILE COMPLETION BANNER */}
        <div className="rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 p-8">
          <h2 className="text-2xl font-bold">Complete Your Profile</h2>
          <p className="mt-3 text-slate-300">
            A complete profile improves mentor matching and AI recommendations.
          </p>
          <div className="mt-6 h-3 rounded-full bg-slate-700">
            <div
              className="h-3 rounded-full bg-blue-500 transition-all"
              style={{ width: `${profileCompletion}%` }}
            />
          </div>
          <p className="mt-3 text-sm text-slate-400">
            Profile Completion: {profileCompletion}%
          </p>
          <a
            href="/student/profile"
            className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700"
          >
            Complete Profile
          </a>
        </div>

        {/* STATS GRID */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-slate-400">Career Score</p>
            <h2 className="mt-2 text-4xl font-bold">{careerScore}</h2>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-slate-400">Assessments</p>
            <h2 className="mt-2 text-4xl font-bold">{assessments.length}</h2>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-slate-400">Roadmaps</p>
            <h2 className="mt-2 text-4xl font-bold">{roadmaps.length}</h2>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-slate-400">Skills</p>
            <h2 className="mt-2 text-4xl font-bold">
              {student?.skills?.length || 0}
            </h2>
          </div>
        </div>

        {/* UPCOMING SESSIONS */}
        <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-bold">📅 Upcoming Sessions</h2>
          {upcomingBookings.length === 0 ? (
            <p className="mt-4 text-slate-400">
              No upcoming sessions.{" "}
              <a href="/mentors" className="text-blue-400 hover:underline">
                Book a mentor
              </a>
            </p>
          ) : (
            <div className="mt-6 space-y-4">
              {upcomingBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/50 p-4"
                >
                  <div>
                    <p className="font-semibold">{booking.mentor.user.name}</p>
                    <p className="text-sm text-slate-400">
                      {new Date(booking.scheduledAt).toLocaleString()}
                    </p>
                  </div>
                 <span
  className={`rounded-full px-3 py-1 text-xs font-semibold ${
    booking.status === "PENDING"
      ? "bg-yellow-500/20 text-yellow-400"
      : booking.status === "CONFIRMED"
      ? "bg-green-500/20 text-green-400"
      : booking.status === "COMPLETED"
      ? "bg-blue-500/20 text-blue-400"
      : booking.status === "CANCELLED"
      ? "bg-red-500/20 text-red-400"
      : "bg-gray-500/20 text-gray-400"
  }`}
>
  {booking.status}
</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* RECOMMENDED DOMAIN + ROADMAP */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-bold">🎯 Recommended Domain</h2>
            <p className="mt-4 text-xl">{recommendedDomain}</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-bold">🗺️ Active Roadmap</h2>
            <div className="mt-4">
              <p>{roadmapTitle}</p>
              <p className="mt-2 text-slate-400">{roadmapDescription}</p>
            </div>
          </div>
        </div>

        {/* PROFILE SUMMARY */}
        <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-bold">👤 Profile Summary</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <p>Institution: {student?.institution || "Not Set"}</p>
            <p>Degree: {student?.degree || "Not Set"}</p>
            <p>Career Goal: {student?.careerGoal || "Not Set"}</p>
            <p>Email: {currentUser.email}</p>
            <p>LinkedIn: {student?.linkedinUrl || "Not Set"}</p>
            <p>GitHub: {student?.githubUrl || "Not Set"}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
