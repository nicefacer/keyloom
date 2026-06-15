"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getOrCreateWallet(userId: string) {
  let wallet = await prisma.wallet.findUnique({
    where: { userId },
    include: {
      transactions: { orderBy: { createdAt: "desc" }, take: 20 },
    },
  });

  if (!wallet) {
    wallet = await prisma.wallet.create({
      data: { userId },
      include: {
        transactions: { orderBy: { createdAt: "desc" }, take: 20 },
      },
    });
  }

  return wallet;
}

export async function depositFunds(
  userId: string,
  amount: number,
  description?: string
) {
  if (amount <= 0) throw new Error("Amount must be positive");

  const wallet = await getOrCreateWallet(userId);

  await prisma.$transaction([
    prisma.wallet.update({
      where: { id: wallet.id },
      data: { balance: { increment: amount } },
    }),
    prisma.walletTransaction.create({
      data: {
        walletId: wallet.id,
        type: "DEPOSIT",
        amount,
        status: "COMPLETED",
        description: description || "Funds deposited",
      },
    }),
  ]);

  revalidatePath("/dashboard");
  return { success: true };
}

export async function withdrawFunds(
  userId: string,
  amount: number,
  description?: string
) {
  if (amount <= 0) throw new Error("Amount must be positive");

  const wallet = await getOrCreateWallet(userId);

  if (wallet.balance < amount) {
    return { success: false, error: "Insufficient funds" };
  }

  await prisma.$transaction([
    prisma.wallet.update({
      where: { id: wallet.id },
      data: { balance: { decrement: amount } },
    }),
    prisma.walletTransaction.create({
      data: {
        walletId: wallet.id,
        type: "WITHDRAWAL",
        amount,
        status: "COMPLETED",
        description: description || "Funds withdrawn",
      },
    }),
  ]);

  revalidatePath("/dashboard");
  return { success: true };
}

export async function transferFunds(
  fromUserId: string,
  toUserId: string,
  amount: number,
  description?: string
) {
  if (amount <= 0) throw new Error("Amount must be positive");

  const fromWallet = await getOrCreateWallet(fromUserId);
  const toWallet = await getOrCreateWallet(toUserId);

  if (fromWallet.balance < amount) {
    return { success: false, error: "Insufficient funds" };
  }

  await prisma.$transaction([
    prisma.wallet.update({
      where: { id: fromWallet.id },
      data: { balance: { decrement: amount } },
    }),
    prisma.wallet.update({
      where: { id: toWallet.id },
      data: { balance: { increment: amount } },
    }),
    prisma.walletTransaction.create({
      data: {
        walletId: fromWallet.id,
        type: "TRANSFER_OUT",
        amount,
        status: "COMPLETED",
        description: description || "Transfer sent",
        reference: toWallet.userId,
      },
    }),
    prisma.walletTransaction.create({
      data: {
        walletId: toWallet.id,
        type: "TRANSFER_IN",
        amount,
        status: "COMPLETED",
        description: description || "Transfer received",
        reference: fromWallet.userId,
      },
    }),
  ]);

  revalidatePath("/dashboard");
  return { success: true };
}

export async function getTransactionHistory(
  userId: string,
  page: number = 1,
  limit: number = 20
) {
  const wallet = await prisma.wallet.findUnique({ where: { userId } });
  if (!wallet) return { transactions: [], total: 0 };

  const [transactions, total] = await Promise.all([
    prisma.walletTransaction.findMany({
      where: { walletId: wallet.id },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.walletTransaction.count({ where: { walletId: wallet.id } }),
  ]);

  return { transactions, total };
}
