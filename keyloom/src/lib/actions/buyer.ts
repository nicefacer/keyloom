"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function makeOffer(data: {
  propertyId: string;
  buyerId: string;
  downPaymentOffered: number;
  monthlyPaymentOffered: number;
  termYears: number;
  message?: string;
}) {
  const offer = await prisma.offer.create({ data });
  revalidatePath("/dashboard/buyer/discover");
  revalidatePath("/dashboard/seller/offers");
  return offer;
}

export async function withdrawOffer(offerId: string) {
  await prisma.offer.update({
    where: { id: offerId },
    data: { status: "EXPIRED" },
  });
  revalidatePath("/dashboard/buyer");
  revalidatePath("/dashboard/seller/offers");
}

export async function uploadDocument(data: {
  userId: string;
  propertyId?: string;
  type: "CONTRACT" | "INSPECTION" | "TITLE" | "TAX" | "DISCLOSURE" | "OTHER";
  name: string;
  url: string;
}) {
  const doc = await prisma.document.create({ data });
  revalidatePath("/dashboard/buyer/documents");
  return doc;
}
