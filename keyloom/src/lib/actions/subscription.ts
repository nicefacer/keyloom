"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

const PLAN_PRICES: Record<string, number> = {
  FREE: 0,
  PRO: 29,
  ENTERPRISE: 99,
};

export async function getOrCreateSubscription(userId: string) {
  let sub = await prisma.userSubscription.findUnique({
    where: { userId },
  });

  if (!sub) {
    sub = await prisma.userSubscription.create({
      data: { userId, tier: "FREE", status: "ACTIVE", monthlyPrice: 0 },
    });
  }

  return sub;
}

export async function subscribeToPlan(userId: string, tier: string) {
  if (!["FREE", "PRO", "ENTERPRISE"].includes(tier)) {
    return { success: false, error: "Invalid plan" };
  }

  const price = PLAN_PRICES[tier];
  const existing = await getOrCreateSubscription(userId);

  if (existing.tier === tier) {
    return { success: false, error: "Already on this plan" };
  }

  // If upgrading to paid plan, charge wallet
  if (price > 0) {
    const wallet = await prisma.wallet.findUnique({ where: { userId } });
    if (!wallet || wallet.balance < price) {
      return {
        success: false,
        error: "Insufficient wallet balance. Please deposit funds first.",
      };
    }

    await prisma.$transaction([
      prisma.wallet.update({
        where: { id: wallet.id },
        data: { balance: { decrement: price } },
      }),
      prisma.walletTransaction.create({
        data: {
          walletId: wallet.id,
          type: "SUBSCRIPTION_FEE",
          amount: price,
          status: "COMPLETED",
          description: `${tier} plan subscription`,
        },
      }),
      prisma.userSubscription.update({
        where: { id: existing.id },
        data: {
          tier: tier as "FREE" | "PRO" | "ENTERPRISE",
          status: "ACTIVE",
          monthlyPrice: price,
          startDate: new Date(),
          endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          cancelledAt: null,
        },
      }),
    ]);
  } else {
    await prisma.userSubscription.update({
      where: { id: existing.id },
      data: {
        tier: "FREE",
        status: "ACTIVE",
        monthlyPrice: 0,
        cancelledAt: null,
        endDate: null,
      },
    });
  }

  revalidatePath("/dashboard");
  return { success: true };
}

export async function cancelSubscription(userId: string) {
  const sub = await prisma.userSubscription.findUnique({
    where: { userId },
  });

  if (!sub || sub.tier === "FREE") {
    return { success: false, error: "No active paid subscription" };
  }

  await prisma.userSubscription.update({
    where: { id: sub.id },
    data: {
      status: "CANCELLED",
      cancelledAt: new Date(),
    },
  });

  revalidatePath("/dashboard");
  return { success: true };
}
