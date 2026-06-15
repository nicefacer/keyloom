import { getDemoSeller } from "@/lib/demo-user";
import { redirect } from "next/navigation";
import { getForumCategories, getForumPosts } from "@/lib/actions/forum";
import { CommunityForum } from "@/components/dashboard/forum/community-forum";

export default async function SellerCommunityPage() {
  const user = await getDemoSeller();
  if (!user) redirect("/login");

  const [categories, posts] = await Promise.all([
    getForumCategories(),
    getForumPosts(),
  ]);

  const serializedCategories = categories.map((c) => ({
    id: c.id,
    name: c.name,
    description: c.description,
    icon: c.icon,
    _count: c._count,
  }));

  const serializedPosts = posts.map((p) => ({
    ...p,
    createdAt: p.createdAt.toISOString(),
    author: p.author,
    category: p.category,
    _count: p._count,
  }));

  return (
    <CommunityForum
      userId={user.id}
      userRole={user.role}
      categories={serializedCategories}
      posts={serializedPosts}
    />
  );
}
