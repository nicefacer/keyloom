import { getDemoAdmin } from "@/lib/demo-user";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { AdminReviewsClient } from "@/components/dashboard/admin/admin-reviews-client";

export default async function AdminReviewsPage() {
  const user = await getDemoAdmin();
  if (!user) redirect("/admin-portal/login");

  const [stories, interviews] = await Promise.all([
    prisma.successStory.findMany({
      include: { user: { select: { name: true, email: true, role: true } } },
      orderBy: { createdAt: "desc" },
    }),
    prisma.interviewBooking.findMany({
      include: { user: { select: { name: true, email: true, role: true } } },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <AdminReviewsClient
      stories={stories.map((s) => ({
        id: s.id,
        title: s.title,
        content: s.content,
        excerpt: s.excerpt,
        metric: s.metric,
        status: s.status,
        adminNotes: s.adminNotes,
        publishedAt: s.publishedAt?.toISOString() || null,
        createdAt: s.createdAt.toISOString(),
        userName: s.user.name || "Unknown",
        userEmail: s.user.email,
        userRole: s.user.role,
      }))}
      interviews={interviews.map((i) => ({
        id: i.id,
        preferredDate: i.preferredDate?.toISOString() || null,
        scheduledDate: i.scheduledDate?.toISOString() || null,
        duration: i.duration,
        notes: i.notes,
        adminNotes: i.adminNotes,
        status: i.status,
        meetingLink: i.meetingLink,
        createdAt: i.createdAt.toISOString(),
        userName: i.user.name || "Unknown",
        userEmail: i.user.email,
        userRole: i.user.role,
      }))}
    />
  );
}
