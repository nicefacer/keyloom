"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getUserTickets(userId: string) {
  return prisma.supportTicket.findMany({
    where: { userId },
    orderBy: { updatedAt: "desc" },
    include: {
      _count: { select: { messages: true } },
      messages: {
        orderBy: { createdAt: "desc" },
        take: 1,
        include: { sender: { select: { name: true } } },
      },
    },
  });
}

export async function getTicketDetail(ticketId: string) {
  return prisma.supportTicket.findUnique({
    where: { id: ticketId },
    include: {
      user: { select: { id: true, name: true, role: true } },
      messages: {
        orderBy: { createdAt: "asc" },
        include: { sender: { select: { id: true, name: true, role: true } } },
      },
    },
  });
}

export async function createTicket(data: {
  userId: string;
  subject: string;
  category: string;
  priority: string;
  message: string;
}) {
  const ticket = await prisma.supportTicket.create({
    data: {
      userId: data.userId,
      subject: data.subject,
      category: data.category as any,
      priority: data.priority as any,
      messages: {
        create: {
          senderId: data.userId,
          content: data.message,
          isStaff: false,
        },
      },
    },
    include: {
      _count: { select: { messages: true } },
      messages: {
        include: { sender: { select: { name: true } } },
      },
    },
  });
  revalidatePath("/dashboard/buyer/help");
  revalidatePath("/dashboard/seller/help");
  return ticket;
}

export async function addTicketMessage(data: {
  ticketId: string;
  senderId: string;
  content: string;
  isStaff?: boolean;
}) {
  const message = await prisma.ticketMessage.create({
    data: {
      ticketId: data.ticketId,
      senderId: data.senderId,
      content: data.content,
      isStaff: data.isStaff || false,
    },
  });
  await prisma.supportTicket.update({
    where: { id: data.ticketId },
    data: { status: data.isStaff ? "WAITING" : "OPEN" },
  });
  revalidatePath("/dashboard/buyer/help");
  revalidatePath("/dashboard/seller/help");
  return message;
}

export async function closeTicket(ticketId: string) {
  await prisma.supportTicket.update({
    where: { id: ticketId },
    data: { status: "CLOSED", resolvedAt: new Date() },
  });
  revalidatePath("/dashboard/buyer/help");
  revalidatePath("/dashboard/seller/help");
}

export async function reopenTicket(ticketId: string) {
  await prisma.supportTicket.update({
    where: { id: ticketId },
    data: { status: "OPEN", resolvedAt: null },
  });
  revalidatePath("/dashboard/buyer/help");
  revalidatePath("/dashboard/seller/help");
}
