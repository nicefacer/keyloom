import { getDemoAdmin } from "@/lib/demo-user";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { AdminBlogClient } from "@/components/dashboard/admin/admin-blog-client";

export default async function AdminBlogPage() {
  const user = await getDemoAdmin();
  if (!user) redirect("/admin-portal/login");

  const [posts, approvedStories] = await Promise.all([
    prisma.blogPost.findMany({
      include: { author: { select: { name: true, email: true } } },
      orderBy: { createdAt: "desc" },
    }),
    prisma.successStory.findMany({
      where: { status: { in: ["APPROVED", "FEATURED"] } },
      include: { user: { select: { name: true, role: true } } },
      orderBy: { publishedAt: "desc" },
    }),
  ]);

  return (
    <AdminBlogClient
      adminId={user.id}
      posts={posts.map((p) => ({
        id: p.id,
        title: p.title,
        slug: p.slug,
        excerpt: p.excerpt,
        content: p.content,
        coverImage: p.coverImage,
        category: p.category,
        tags: p.tags ? (typeof p.tags === "string" ? JSON.parse(p.tags as string) : p.tags) : [],
        storyId: p.storyId,
        canvaDesignId: p.canvaDesignId,
        status: p.status,
        views: p.views,
        publishedAt: p.publishedAt?.toISOString() || null,
        createdAt: p.createdAt.toISOString(),
        authorName: p.author.name || "Unknown",
      }))}
      importableStories={approvedStories.map((s) => ({
        id: s.id,
        title: s.title,
        excerpt: s.excerpt,
        userName: s.user.name || "Unknown",
        userRole: s.user.role,
      }))}
    />
  );
}
