"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// ─── User Actions ───────────────────────────────────────────────────

export async function verifyUser(
  userId: string,
  field: "identityVerified" | "incomeVerified"
) {
  await prisma.user.update({
    where: { id: userId },
    data: { [field]: "VERIFIED" },
  });
  revalidatePath("/dashboard/admin/users");
}

export async function rejectVerification(
  userId: string,
  field: "identityVerified" | "incomeVerified"
) {
  await prisma.user.update({
    where: { id: userId },
    data: { [field]: "FAILED" },
  });
  revalidatePath("/dashboard/admin/users");
}

export async function changeUserRole(userId: string, role: "SELLER" | "BUYER" | "ADMIN") {
  await prisma.user.update({
    where: { id: userId },
    data: { role },
  });
  revalidatePath("/dashboard/admin/users");
}

export async function suspendUser(userId: string) {
  await prisma.user.update({
    where: { id: userId },
    data: {
      identityVerified: "FAILED",
      incomeVerified: "FAILED",
    },
  });

  await prisma.property.updateMany({
    where: { sellerId: userId, status: "ACTIVE" },
    data: { status: "DELISTED" },
  });

  revalidatePath("/dashboard/admin/users");
  revalidatePath("/dashboard/admin/properties");
}

// ─── Property Actions ───────────────────────────────────────────────

export async function approveProperty(propertyId: string) {
  await prisma.property.update({
    where: { id: propertyId },
    data: { status: "ACTIVE", verificationStatus: "VERIFIED" },
  });
  revalidatePath("/dashboard/admin/properties");
}

export async function delistProperty(propertyId: string) {
  await prisma.property.update({
    where: { id: propertyId },
    data: { status: "DELISTED" },
  });
  revalidatePath("/dashboard/admin/properties");
}

export async function reactivateProperty(propertyId: string) {
  await prisma.property.update({
    where: { id: propertyId },
    data: { status: "ACTIVE" },
  });
  revalidatePath("/dashboard/admin/properties");
}

// ─── Agreement Actions ──────────────────────────────────────────────

export async function terminateAgreement(agreementId: string) {
  const agreement = await prisma.agreement.update({
    where: { id: agreementId },
    data: { status: "TERMINATED" },
  });

  await prisma.property.update({
    where: { id: agreement.propertyId },
    data: { status: "ACTIVE" },
  });

  revalidatePath("/dashboard/admin/agreements");
  revalidatePath("/dashboard/admin/properties");
}

export async function flagDefault(agreementId: string) {
  await prisma.agreement.update({
    where: { id: agreementId },
    data: {
      status: "DEFAULTED",
      defaultNoticeDate: new Date(),
    },
  });
  revalidatePath("/dashboard/admin/agreements");
}

export async function activateAgreement(agreementId: string) {
  await prisma.agreement.update({
    where: { id: agreementId },
    data: {
      status: "ACTIVE",
      startDate: new Date(),
      defaultNoticeDate: null,
    },
  });
  revalidatePath("/dashboard/admin/agreements");
}

// ─── Payment Actions ────────────────────────────────────────────────

export async function markPaymentPaid(paymentId: string) {
  await prisma.payment.update({
    where: { id: paymentId },
    data: { status: "PAID", paidDate: new Date() },
  });
  revalidatePath("/dashboard/admin/payments");
}

export async function refundPayment(paymentId: string) {
  await prisma.payment.update({
    where: { id: paymentId },
    data: { status: "REFUNDED" },
  });
  revalidatePath("/dashboard/admin/payments");
}

// ─── Health Score Actions ──────────────────────────────────────────

export async function recalculateHealthScore(buyerId: string) {
  const payments = await prisma.payment.findMany({
    where: { buyerId },
    select: { status: true },
  });
  const total = payments.length;
  const paid = payments.filter((p) => p.status === "PAID").length;
  const late = payments.filter((p) => p.status === "LATE").length;
  const paymentHistory = total > 0 ? Math.round(((paid + late * 0.5) / total) * 100) : 0;

  const user = await prisma.user.findUnique({
    where: { id: buyerId },
    select: { incomeVerified: true, identityVerified: true },
  });
  const incomeVerification = user?.incomeVerified === "VERIFIED" ? 100 : user?.incomeVerified === "PENDING" ? 50 : 0;
  const employmentStability = incomeVerification > 0 ? 80 : 40;
  const platformBehavior = user?.identityVerified === "VERIFIED" ? 90 : 60;

  const avg = (paymentHistory + incomeVerification + employmentStability + platformBehavior) / 4;
  const score = avg >= 95 ? "A+" : avg >= 85 ? "A" : avg >= 75 ? "B" : avg >= 60 ? "C" : avg >= 40 ? "D" : "F";

  await prisma.buyerHealthScore.create({
    data: { buyerId, score, paymentHistory, incomeVerification, employmentStability, platformBehavior },
  });

  revalidatePath("/dashboard/admin/health-scores");
}

// ─── Escrow Actions ────────────────────────────────────────────────

export async function releaseEscrow(agreementId: string) {
  await prisma.agreement.update({
    where: { id: agreementId },
    data: { escrowStatus: "RELEASED" },
  });
  revalidatePath("/dashboard/admin/escrow");
}

export async function refundEscrow(agreementId: string) {
  await prisma.agreement.update({
    where: { id: agreementId },
    data: { escrowStatus: "REFUNDED" },
  });
  revalidatePath("/dashboard/admin/escrow");
}

// ─── Marketplace Admin Actions ─────────────────────────────────────

export async function featureMarketplaceListing(listingId: string, days: number) {
  const until = new Date();
  until.setDate(until.getDate() + days);
  await prisma.marketplaceListing.update({
    where: { id: listingId },
    data: { featuredUntil: until },
  });
  revalidatePath("/dashboard/admin/marketplace");
}

export async function delistMarketplaceListing(listingId: string) {
  await prisma.marketplaceListing.update({
    where: { id: listingId },
    data: { status: "CANCELLED" },
  });
  revalidatePath("/dashboard/admin/marketplace");
}

export async function reactivateMarketplaceListing(listingId: string) {
  await prisma.marketplaceListing.update({
    where: { id: listingId },
    data: { status: "ACTIVE" },
  });
  revalidatePath("/dashboard/admin/marketplace");
}
