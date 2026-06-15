import { getDemoSeller } from "@/lib/demo-user";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { ReviewsDashboard } from "@/components/dashboard/reviews/reviews-dashboard";

export default async function SellerReviewsPage() {
  const user = await getDemoSeller();
  if (!user) redirect("/login");

  const [stories, interviews] = await Promise.all([
    prisma.successStory.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
    }),
    prisma.interviewBooking.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const approvedStories = await prisma.successStory.findMany({
    where: { status: { in: ["APPROVED", "FEATURED"] } },
    include: { user: { select: { name: true, role: true } } },
    orderBy: { publishedAt: "desc" },
    take: 6,
  });

  return (
    <ReviewsDashboard
      role="seller"
      userId={user.id}
      myStories={stories.map((s) => ({
        ...s,
        createdAt: s.createdAt.toISOString(),
        updatedAt: s.updatedAt.toISOString(),
        publishedAt: s.publishedAt?.toISOString() || null,
      }))}
      myInterviews={interviews.map((i) => ({
        ...i,
        preferredDate: i.preferredDate?.toISOString() || null,
        scheduledDate: i.scheduledDate?.toISOString() || null,
        createdAt: i.createdAt.toISOString(),
        updatedAt: i.updatedAt.toISOString(),
      }))}
      communityStories={approvedStories.map((s) => ({
        id: s.id,
        title: s.title,
        excerpt: s.excerpt,
        metric: s.metric,
        userName: s.user.name || "Anonymous",
        userRole: s.user.role,
        publishedAt: s.publishedAt?.toISOString() || null,
      }))}
    />
  );
}
