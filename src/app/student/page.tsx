import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

import { ProfileCompletionBanner } from "@/components/student/ProfileCompletionBanner";
import { StatsGrid } from "@/components/student/StatsGrid";
import { UpcomingSessions } from "@/components/student/UpcomingSessions";
import { RecommendedDomainCard } from "@/components/student/RecommendedDomainCard";
import { ActiveRoadmapCard } from "@/components/student/ActiveRoadmapCard";
import { ProfileSummary } from "@/components/student/ProfileSummary";
import { DashboardSkeleton } from "@/components/ui/Skeleton";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Track your profile, assessments, and roadmap.",
};

// ✅ Revalidate every 60s — personal dashboard, not real-time
export const revalidate = 60;

async function getDashboardData(userId: string) {
  const student = await prisma.student.findUnique({
    where: { userId },
    include: { user: true },
  });

  if (!student) {
    throw new Error("Student profile not found for this user");
  }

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
        status: { in: ["PENDING", "CONFIRMED"] },
      },
      include: { mentor: { include: { user: true } } },
      orderBy: { scheduledAt: "asc" },
      take: 3,
    }),
  ]);

  return { student, assessments, roadmaps, upcomingBookings };
}

export default async function StudentDashboard() {
  const currentUser = await getCurrentUser();
  if (!currentUser) redirect("/login");

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl p-8">
        <header className="mb-10">
          <h1 className="text-5xl font-bold">
            Welcome Back, {currentUser.name || "Student"} 👋
          </h1>
          <p className="mt-3 text-slate-400">
            Track your profile, assessments and roadmap.
          </p>
        </header>

        <Suspense fallback={<DashboardSkeleton variant="banner" />}>
          <DashboardData
            userId={currentUser.id}
            userName={currentUser.name}
            userEmail={currentUser.email}
          />
        </Suspense>
      </div>
    </main>
  );
}

async function DashboardData({
  userId,
  userName,
  userEmail,
}: {
  userId: string;
  userName: string | null | undefined;
  userEmail: string;
}) {
  const { student, assessments, roadmaps, upcomingBookings } =
    await getDashboardData(userId);

  const latestAssessment = assessments[0];
  const latestRoadmap = roadmaps[0];

  return (
    <>
      <ProfileCompletionBanner student={student} />

      <StatsGrid
        careerScore={latestAssessment?.score ?? 0}
        assessmentsCount={assessments.length}
        roadmapsCount={roadmaps.length}
        skillsCount={student?.skills?.length ?? 0}
      />

      <div className="mt-8">
        <UpcomingSessions bookings={upcomingBookings} />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RecommendedDomainCard
          domain={latestAssessment?.recommendedDomains?.[0] ?? "Not Available"}
        />
        <ActiveRoadmapCard
          title={latestRoadmap?.title ?? "No Roadmap Generated"}
          description={latestRoadmap?.description ?? ""}
        />
      </div>

      <div className="mt-8">
        <ProfileSummary
          student={student}
          userName={userName}
          userEmail={userEmail}
        />
      </div>
    </>
  );
}
