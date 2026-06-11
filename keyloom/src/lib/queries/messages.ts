import { prisma } from "@/lib/prisma";

export async function getConversations(userId: string) {
  const sent = await prisma.message.findMany({
    where: { senderId: userId },
    select: { receiverId: true, propertyId: true },
    distinct: ["receiverId", "propertyId"],
  });
  const received = await prisma.message.findMany({
    where: { receiverId: userId },
    select: { senderId: true, propertyId: true },
    distinct: ["senderId", "propertyId"],
  });

  const convMap = new Map<string, { otherUserId: string; propertyId: string | null }>();

  for (const m of sent) {
    const key = `${m.receiverId}-${m.propertyId || "general"}`;
    convMap.set(key, { otherUserId: m.receiverId, propertyId: m.propertyId });
  }
  for (const m of received) {
    const key = `${m.senderId}-${m.propertyId || "general"}`;
    convMap.set(key, { otherUserId: m.senderId, propertyId: m.propertyId });
  }

  const conversations = await Promise.all(
    Array.from(convMap.values()).map(async ({ otherUserId, propertyId }) => {
      const [otherUser, property, lastMessage, unreadCount] = await Promise.all([
        prisma.user.findUnique({
          where: { id: otherUserId },
          select: { id: true, name: true, email: true, role: true },
        }),
        propertyId
          ? prisma.property.findUnique({
              where: { id: propertyId },
              select: { id: true, title: true },
            })
          : null,
        prisma.message.findFirst({
          where: {
            OR: [
              { senderId: userId, receiverId: otherUserId, propertyId },
              { senderId: otherUserId, receiverId: userId, propertyId },
            ],
          },
          orderBy: { createdAt: "desc" },
        }),
        prisma.message.count({
          where: {
            senderId: otherUserId,
            receiverId: userId,
            propertyId,
            read: false,
          },
        }),
      ]);

      return {
        otherUser,
        property,
        lastMessage,
        unreadCount,
      };
    })
  );

  return conversations.sort(
    (a, b) =>
      new Date(b.lastMessage?.createdAt || 0).getTime() -
      new Date(a.lastMessage?.createdAt || 0).getTime()
  );
}

export async function getMessages(
  userId: string,
  otherUserId: string,
  propertyId: string | null
) {
  const where = propertyId
    ? {
        OR: [
          { senderId: userId, receiverId: otherUserId, propertyId },
          { senderId: otherUserId, receiverId: userId, propertyId },
        ],
      }
    : {
        OR: [
          { senderId: userId, receiverId: otherUserId },
          { senderId: otherUserId, receiverId: userId },
        ],
      };

  const messages = await prisma.message.findMany({
    where,
    include: {
      sender: { select: { id: true, name: true } },
    },
    orderBy: { createdAt: "asc" },
  });

  await prisma.message.updateMany({
    where: { senderId: otherUserId, receiverId: userId, read: false },
    data: { read: true },
  });

  return messages;
}
