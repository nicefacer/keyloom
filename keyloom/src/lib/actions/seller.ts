"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createProperty(data: {
  sellerId: string;
  title: string;
  description: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  price: number;
  downPayment: number;
  monthlyPayment: number;
  termYears: number;
  bedrooms?: number;
  bathrooms?: number;
  sqft?: number;
  yearBuilt?: number;
  propertyType: string;
  estimatedRent?: number;
  propertyTax?: number;
  insurance?: number;
  maintenanceEst?: number;
}) {
  const property = await prisma.property.create({
    data: {
      ...data,
      propertyType: data.propertyType as "SINGLE_FAMILY" | "MULTI_FAMILY" | "CONDO" | "TOWNHOUSE" | "COMMERCIAL" | "LAND",
      status: "DRAFT",
    },
  });
  revalidatePath("/dashboard/seller/properties");
  return property;
}

export async function publishProperty(propertyId: string) {
  await prisma.property.update({
    where: { id: propertyId },
    data: { status: "ACTIVE" },
  });
  revalidatePath("/dashboard/seller/properties");
}

export async function delistProperty(propertyId: string) {
  await prisma.property.update({
    where: { id: propertyId },
    data: { status: "DELISTED" },
  });
  revalidatePath("/dashboard/seller/properties");
}

export async function respondToOffer(
  offerId: string,
  action: "ACCEPTED" | "REJECTED" | "COUNTERED"
) {
  const offer = await prisma.offer.update({
    where: { id: offerId },
    data: { status: action },
    include: { property: true },
  });

  if (action === "ACCEPTED") {
    await prisma.property.update({
      where: { id: offer.propertyId },
      data: { status: "UNDER_AGREEMENT" },
    });
    // Reject all other pending offers for this property
    await prisma.offer.updateMany({
      where: { propertyId: offer.propertyId, status: "PENDING", id: { not: offerId } },
      data: { status: "REJECTED" },
    });
  }

  revalidatePath("/dashboard/seller/offers");
  revalidatePath("/dashboard/seller");
  return offer;
}

export async function createAgreement(data: {
  propertyId: string;
  sellerId: string;
  buyerId: string;
  offerId: string;
  downPayment: number;
  monthlyPayment: number;
  termYears: number;
  interestRate: number;
  lateFee: number;
  gracePeriodDays: number;
  insuranceObligations: string;
  maintenanceObligations: string;
}) {
  const property = await prisma.property.findUnique({ where: { id: data.propertyId } });
  if (!property) throw new Error("Property not found");

  const agreement = await prisma.agreement.create({
    data: {
      ...data,
      terms: {
        type: "contract_for_deed",
        state: property.state,
        propertyAddress: `${property.address}, ${property.city}, ${property.state} ${property.zip}`,
        purchasePrice: property.price,
        downPayment: data.downPayment,
        monthlyPayment: data.monthlyPayment,
        termYears: data.termYears,
        interestRate: data.interestRate,
        lateFee: data.lateFee,
        gracePeriodDays: data.gracePeriodDays,
      },
      status: "DRAFT",
      startDate: new Date(),
    },
  });

  revalidatePath("/dashboard/seller/offers");
  revalidatePath("/dashboard/seller");
  return agreement;
}

export async function addBeneficiary(data: {
  userId: string;
  name: string;
  relationship: "SPOUSE" | "CHILD" | "TRUST" | "OTHER";
  email?: string;
  phone?: string;
  address?: string;
  isPrimary: boolean;
}) {
  if (data.isPrimary) {
    await prisma.beneficiary.updateMany({
      where: { userId: data.userId, isPrimary: true },
      data: { isPrimary: false },
    });
  }
  const beneficiary = await prisma.beneficiary.create({ data });
  revalidatePath("/dashboard/seller/beneficiaries");
  return beneficiary;
}

export async function removeBeneficiary(id: string) {
  await prisma.beneficiary.delete({ where: { id } });
  revalidatePath("/dashboard/seller/beneficiaries");
}

export async function exportPaymentsCSV(sellerId: string) {
  const payments = await prisma.payment.findMany({
    where: { sellerId },
    include: { agreement: { include: { property: true } }, buyer: true },
    orderBy: { dueDate: "desc" },
  });

  const header = "Date,Property,Buyer,Amount,Late Fee,Status,Transaction ID\n";
  const rows = payments
    .map(
      (p) =>
        `${new Date(p.dueDate).toLocaleDateString()},${p.agreement.property.title},${p.buyer.name},${p.amount},${p.lateFee},${p.status},${p.transactionId || ""}`
    )
    .join("\n");

  return header + rows;
}
