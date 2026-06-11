"use server";

import { prisma } from "@/lib/prisma";
import { identityService } from "@/lib/services/identity";
import { incomeService } from "@/lib/services/income";
import { propertyVerificationService } from "@/lib/services/property";
import { revalidatePath } from "next/cache";

export async function verifyIdentity(data: {
  userId: string;
  fullName: string;
  dateOfBirth: string;
  ssn: string;
  address: string;
}) {
  const result = await identityService.verifyIdentity(data);

  if (result.verified) {
    await prisma.user.update({
      where: { id: data.userId },
      data: { identityVerified: "VERIFIED" },
    });
  }

  revalidatePath("/dashboard");
  return result;
}

export async function verifyIncome(data: {
  userId: string;
  plaidToken?: string;
}) {
  const result = await incomeService.verifyIncome(data);

  if (result.verified) {
    await prisma.user.update({
      where: { id: data.userId },
      data: { incomeVerified: "VERIFIED" },
    });
  }

  revalidatePath("/dashboard");
  return result;
}

export async function verifyProperty(propertyId: string) {
  const result = await propertyVerificationService.verifyProperty(propertyId);

  if (result.verified) {
    await prisma.property.update({
      where: { id: propertyId },
      data: { verificationStatus: "VERIFIED" },
    });
  }

  revalidatePath("/dashboard/seller/properties");
  return result;
}
