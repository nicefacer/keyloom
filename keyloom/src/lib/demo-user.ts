import { prisma } from "@/lib/prisma";

export async function getDemoSeller() {
  return prisma.user.findFirst({
    where: { email: "margaret@example.com" },
  });
}

export async function getDemoBuyer() {
  return prisma.user.findFirst({
    where: { email: "sarah@example.com" },
  });
}

export async function getDemoAdmin() {
  return prisma.user.findFirst({
    where: { email: "admin@keyloom.xyz" },
  });
}
