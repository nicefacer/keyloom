"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function sendMessage(data: {
  senderId: string;
  receiverId: string;
  propertyId?: string;
  content: string;
}) {
  const message = await prisma.message.create({
    data: {
      senderId: data.senderId,
      receiverId: data.receiverId,
      propertyId: data.propertyId || null,
      content: data.content,
    },
  });
  revalidatePath("/dashboard");
  return message;
}

export async function markMessagesRead(
  userId: string,
  otherUserId: string
) {
  await prisma.message.updateMany({
    where: { senderId: otherUserId, receiverId: userId, read: false },
    data: { read: true },
  });
  revalidatePath("/dashboard");
}
