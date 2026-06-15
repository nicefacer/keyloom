"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function uploadDocument(data: {
  userId: string;
  propertyId?: string;
  type: string;
  name: string;
  fileSize?: number;
  mimeType?: string;
}) {
  const doc = await prisma.document.create({
    data: {
      userId: data.userId,
      propertyId: data.propertyId || null,
      type: data.type as "CONTRACT" | "INSPECTION" | "TITLE" | "TAX" | "DISCLOSURE" | "INSURANCE" | "OTHER",
      name: data.name,
      url: `/documents/${Date.now()}-${data.name.replace(/\s+/g, "-").toLowerCase()}`,
      fileSize: data.fileSize || null,
      mimeType: data.mimeType || null,
    },
  });

  revalidatePath("/dashboard");
  return { success: true, document: doc };
}

export async function deleteDocument(documentId: string, userId: string) {
  const doc = await prisma.document.findFirst({
    where: { id: documentId, userId },
  });

  if (!doc) return { success: false, error: "Document not found" };

  await prisma.document.delete({ where: { id: documentId } });

  revalidatePath("/dashboard");
  return { success: true };
}

export async function renameDocument(
  documentId: string,
  userId: string,
  newName: string
) {
  const doc = await prisma.document.findFirst({
    where: { id: documentId, userId },
  });

  if (!doc) return { success: false, error: "Document not found" };

  await prisma.document.update({
    where: { id: documentId },
    data: { name: newName },
  });

  revalidatePath("/dashboard");
  return { success: true };
}

export async function getUserDocuments(userId: string) {
  return prisma.document.findMany({
    where: { userId },
    include: { property: { select: { title: true, address: true } } },
    orderBy: { uploadedAt: "desc" },
  });
}
