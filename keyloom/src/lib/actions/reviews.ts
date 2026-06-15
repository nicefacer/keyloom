"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createSuccessStory(data: {
  userId: string;
  title: string;
  content: string;
  excerpt?: string;
  propertyId?: string;
  metric?: string;
}) {
  const story = await prisma.successStory.create({
    data: {
      ...data,
      status: "SUBMITTED",
    },
  });
  revalidatePath("/dashboard/seller/reviews");
  revalidatePath("/dashboard/buyer/reviews");
  return story;
}

export async function updateSuccessStory(
  storyId: string,
  data: {
    title?: string;
    content?: string;
    excerpt?: string;
    metric?: string;
  }
) {
  const story = await prisma.successStory.update({
    where: { id: storyId },
    data,
  });
  revalidatePath("/dashboard/seller/reviews");
  revalidatePath("/dashboard/buyer/reviews");
  return story;
}

export async function deleteSuccessStory(storyId: string) {
  await prisma.successStory.delete({ where: { id: storyId } });
  revalidatePath("/dashboard/seller/reviews");
  revalidatePath("/dashboard/buyer/reviews");
}

export async function requestInterview(data: {
  userId: string;
  preferredDate?: string;
  notes?: string;
}) {
  const booking = await prisma.interviewBooking.create({
    data: {
      userId: data.userId,
      preferredDate: data.preferredDate ? new Date(data.preferredDate) : null,
      notes: data.notes,
      status: "REQUESTED",
    },
  });
  revalidatePath("/dashboard/seller/reviews");
  revalidatePath("/dashboard/buyer/reviews");
  return booking;
}

export async function cancelInterview(bookingId: string) {
  await prisma.interviewBooking.update({
    where: { id: bookingId },
    data: { status: "CANCELLED" },
  });
  revalidatePath("/dashboard/seller/reviews");
  revalidatePath("/dashboard/buyer/reviews");
}

// Admin actions
export async function approveStory(storyId: string, adminNotes?: string) {
  await prisma.successStory.update({
    where: { id: storyId },
    data: {
      status: "APPROVED",
      adminNotes,
      publishedAt: new Date(),
    },
  });
  revalidatePath("/dashboard/admin/reviews");
}

export async function featureStory(storyId: string) {
  await prisma.successStory.update({
    where: { id: storyId },
    data: { status: "FEATURED" },
  });
  revalidatePath("/dashboard/admin/reviews");
}

export async function rejectStory(storyId: string, adminNotes?: string) {
  await prisma.successStory.update({
    where: { id: storyId },
    data: { status: "REJECTED", adminNotes },
  });
  revalidatePath("/dashboard/admin/reviews");
}

export async function scheduleInterview(
  bookingId: string,
  data: { scheduledDate: string; meetingLink?: string; adminNotes?: string }
) {
  await prisma.interviewBooking.update({
    where: { id: bookingId },
    data: {
      scheduledDate: new Date(data.scheduledDate),
      meetingLink: data.meetingLink,
      adminNotes: data.adminNotes,
      status: "SCHEDULED",
    },
  });
  revalidatePath("/dashboard/admin/reviews");
}

export async function completeInterview(bookingId: string) {
  await prisma.interviewBooking.update({
    where: { id: bookingId },
    data: { status: "COMPLETED" },
  });
  revalidatePath("/dashboard/admin/reviews");
}
