"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getMarketplaceListings(filters?: {
  type?: string;
  minPrice?: number;
  maxPrice?: number;
  minYield?: number;
  state?: string;
  search?: string;
}) {
  const where: Record<string, unknown> = { status: "ACTIVE" };

  if (filters?.type && filters.type !== "ALL") {
    where.listingType = filters.type;
  }
  if (filters?.minPrice) {
    where.askingPrice = { ...(where.askingPrice as object || {}), gte: filters.minPrice };
  }
  if (filters?.maxPrice) {
    where.askingPrice = { ...(where.askingPrice as object || {}), lte: filters.maxPrice };
  }
  if (filters?.minYield) {
    where.yieldPercent = { gte: filters.minYield };
  }
  if (filters?.state) {
    where.propertyState = filters.state;
  }
  if (filters?.search) {
    where.OR = [
      { title: { contains: filters.search } },
      { description: { contains: filters.search } },
      { propertyCity: { contains: filters.search } },
      { propertyAddress: { contains: filters.search } },
    ];
  }

  return prisma.marketplaceListing.findMany({
    where,
    orderBy: [{ featuredUntil: "desc" }, { createdAt: "desc" }],
    include: {
      seller: { select: { id: true, name: true, image: true, role: true } },
      _count: { select: { offers: true } },
    },
  });
}

export async function getMarketplaceListing(id: string) {
  const listing = await prisma.marketplaceListing.findUnique({
    where: { id },
    include: {
      seller: { select: { id: true, name: true, image: true, role: true, identityVerified: true } },
      offers: {
        include: {
          buyer: { select: { id: true, name: true, image: true } },
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (listing) {
    await prisma.marketplaceListing.update({
      where: { id },
      data: { views: { increment: 1 } },
    });
  }

  return listing;
}

export async function getUserListings(userId: string) {
  return prisma.marketplaceListing.findMany({
    where: { sellerId: userId },
    orderBy: { createdAt: "desc" },
    include: {
      _count: { select: { offers: true } },
      offers: {
        where: { status: "PENDING" },
        select: { id: true },
      },
    },
  });
}

export async function createMarketplaceListing(data: {
  sellerId: string;
  title: string;
  description: string;
  listingType: string;
  askingPrice: number;
  monthlyIncome: number;
  remainingTermMonths: number;
  yieldPercent: number;
  propertyAddress: string;
  propertyCity: string;
  propertyState: string;
  propertyType?: string;
  originalPrice?: number;
  outstandingBalance?: number;
  paymentHistory?: string;
}) {
  const listing = await prisma.marketplaceListing.create({
    data: {
      sellerId: data.sellerId,
      title: data.title,
      description: data.description,
      listingType: data.listingType as "NOTE_SALE" | "INCOME_STREAM" | "PARTIAL_NOTE",
      askingPrice: data.askingPrice,
      monthlyIncome: data.monthlyIncome,
      remainingTermMonths: data.remainingTermMonths,
      yieldPercent: data.yieldPercent,
      propertyAddress: data.propertyAddress,
      propertyCity: data.propertyCity,
      propertyState: data.propertyState,
      propertyType: (data.propertyType as "SINGLE_FAMILY" | "MULTI_FAMILY" | "CONDO" | "TOWNHOUSE" | "COMMERCIAL" | "LAND") || "SINGLE_FAMILY",
      originalPrice: data.originalPrice,
      outstandingBalance: data.outstandingBalance,
      paymentHistory: data.paymentHistory,
    },
  });

  revalidatePath("/dashboard/seller/marketplace");
  revalidatePath("/dashboard/buyer/marketplace");
  return listing;
}

export async function updateMarketplaceListingStatus(id: string, status: string) {
  await prisma.marketplaceListing.update({
    where: { id },
    data: { status: status as "ACTIVE" | "PENDING" | "SOLD" | "CANCELLED" },
  });
  revalidatePath("/dashboard/seller/marketplace");
  revalidatePath("/dashboard/buyer/marketplace");
}

export async function createMarketplaceOffer(data: {
  listingId: string;
  buyerId: string;
  offerPrice: number;
  message?: string;
}) {
  const offer = await prisma.marketplaceOffer.create({
    data: {
      listingId: data.listingId,
      buyerId: data.buyerId,
      offerPrice: data.offerPrice,
      message: data.message,
    },
  });

  revalidatePath("/dashboard/seller/marketplace");
  revalidatePath("/dashboard/buyer/marketplace");
  return offer;
}

export async function updateMarketplaceOfferStatus(
  offerId: string,
  status: "ACCEPTED" | "REJECTED"
) {
  const offer = await prisma.marketplaceOffer.update({
    where: { id: offerId },
    data: { status },
    include: { listing: true },
  });

  if (status === "ACCEPTED") {
    await prisma.marketplaceListing.update({
      where: { id: offer.listingId },
      data: { status: "SOLD" },
    });
    await prisma.marketplaceOffer.updateMany({
      where: { listingId: offer.listingId, id: { not: offerId }, status: "PENDING" },
      data: { status: "REJECTED" },
    });
  }

  revalidatePath("/dashboard/seller/marketplace");
  revalidatePath("/dashboard/buyer/marketplace");
  return offer;
}

export async function getUserMarketplaceOffers(userId: string) {
  return prisma.marketplaceOffer.findMany({
    where: { buyerId: userId },
    orderBy: { createdAt: "desc" },
    include: {
      listing: {
        include: {
          seller: { select: { id: true, name: true } },
        },
      },
    },
  });
}
