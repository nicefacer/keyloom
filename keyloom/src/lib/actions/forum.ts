"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getForumCategories() {
  return prisma.forumCategory.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      _count: { select: { posts: true } },
      posts: {
        orderBy: { createdAt: "desc" },
        take: 1,
        include: { author: { select: { name: true } } },
      },
    },
  });
}

export async function getForumPosts(categoryId?: string) {
  return prisma.forumPost.findMany({
    where: categoryId ? { categoryId } : undefined,
    orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
    include: {
      author: { select: { id: true, name: true, role: true, image: true } },
      category: { select: { id: true, name: true } },
      _count: { select: { replies: true } },
    },
  });
}

export async function getForumPost(postId: string) {
  await prisma.forumPost.update({
    where: { id: postId },
    data: { views: { increment: 1 } },
  });

  return prisma.forumPost.findUnique({
    where: { id: postId },
    include: {
      author: { select: { id: true, name: true, role: true, image: true } },
      category: { select: { id: true, name: true } },
      replies: {
        orderBy: { createdAt: "asc" },
        include: {
          author: { select: { id: true, name: true, role: true, image: true } },
        },
      },
    },
  });
}

export async function createForumPost(data: {
  categoryId: string;
  authorId: string;
  title: string;
  content: string;
}) {
  const post = await prisma.forumPost.create({ data });
  revalidatePath("/dashboard/buyer/community");
  revalidatePath("/dashboard/seller/community");
  return post;
}

export async function createForumReply(data: {
  postId: string;
  authorId: string;
  content: string;
}) {
  const reply = await prisma.forumReply.create({ data });
  revalidatePath("/dashboard/buyer/community");
  revalidatePath("/dashboard/seller/community");
  return reply;
}

export async function deleteForumPost(postId: string) {
  await prisma.forumPost.delete({ where: { id: postId } });
  revalidatePath("/dashboard/buyer/community");
  revalidatePath("/dashboard/seller/community");
}

export async function deleteForumReply(replyId: string) {
  await prisma.forumReply.delete({ where: { id: replyId } });
  revalidatePath("/dashboard/buyer/community");
  revalidatePath("/dashboard/seller/community");
}
