"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export async function createBlogPost(data: {
  authorId: string;
  title: string;
  content: string;
  excerpt?: string;
  coverImage?: string;
  tags?: string[];
  category?: string;
  storyId?: string;
  canvaDesignId?: string;
}) {
  const slug = slugify(data.title) + "-" + Date.now().toString(36);
  const post = await prisma.blogPost.create({
    data: {
      ...data,
      slug,
      tags: data.tags ? JSON.stringify(data.tags) : null,
      status: "DRAFT",
    },
  });
  revalidatePath("/dashboard/admin/blog");
  return post;
}

export async function updateBlogPost(
  postId: string,
  data: {
    title?: string;
    content?: string;
    excerpt?: string;
    coverImage?: string;
    tags?: string[];
    category?: string;
    canvaDesignId?: string;
  }
) {
  const updateData: Record<string, unknown> = { ...data };
  if (data.tags) {
    updateData.tags = JSON.stringify(data.tags);
  }
  const post = await prisma.blogPost.update({
    where: { id: postId },
    data: updateData,
  });
  revalidatePath("/dashboard/admin/blog");
  return post;
}

export async function publishBlogPost(postId: string) {
  await prisma.blogPost.update({
    where: { id: postId },
    data: { status: "PUBLISHED", publishedAt: new Date() },
  });
  revalidatePath("/dashboard/admin/blog");
}

export async function unpublishBlogPost(postId: string) {
  await prisma.blogPost.update({
    where: { id: postId },
    data: { status: "DRAFT", publishedAt: null },
  });
  revalidatePath("/dashboard/admin/blog");
}

export async function archiveBlogPost(postId: string) {
  await prisma.blogPost.update({
    where: { id: postId },
    data: { status: "ARCHIVED" },
  });
  revalidatePath("/dashboard/admin/blog");
}

export async function deleteBlogPost(postId: string) {
  await prisma.blogPost.delete({ where: { id: postId } });
  revalidatePath("/dashboard/admin/blog");
}

export async function importStoryToBlog(storyId: string, authorId: string) {
  const story = await prisma.successStory.findUnique({
    where: { id: storyId },
    include: { user: true },
  });
  if (!story) throw new Error("Story not found");

  const slug = slugify(story.title) + "-" + Date.now().toString(36);
  const post = await prisma.blogPost.create({
    data: {
      authorId,
      title: story.title,
      slug,
      content: story.content,
      excerpt: story.excerpt || story.content.substring(0, 200),
      category: "Success Stories",
      storyId: story.id,
      tags: JSON.stringify(["success-story", story.user.role.toLowerCase()]),
      status: "DRAFT",
    },
  });
  revalidatePath("/dashboard/admin/blog");
  return post;
}
