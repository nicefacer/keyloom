"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getExternalProperties(userId: string) {
  return prisma.externalProperty.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}

export async function addExternalProperty(
  userId: string,
  data: {
    title: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    propertyType?: string;
    status?: string;
    purchasePrice: number;
    currentValue: number;
    purchaseDate?: string;
    monthlyMortgage?: number;
    monthlyRent?: number;
    bedrooms?: number;
    bathrooms?: number;
    sqft?: number;
    yearBuilt?: number;
    notes?: string;
  }
) {
  const property = await prisma.externalProperty.create({
    data: {
      userId,
      title: data.title,
      address: data.address,
      city: data.city,
      state: data.state,
      zip: data.zip,
      propertyType: (data.propertyType as any) || "SINGLE_FAMILY",
      status: (data.status as any) || "OWNED",
      purchasePrice: data.purchasePrice,
      currentValue: data.currentValue,
      purchaseDate: data.purchaseDate ? new Date(data.purchaseDate) : null,
      monthlyMortgage: data.monthlyMortgage || null,
      monthlyRent: data.monthlyRent || null,
      bedrooms: data.bedrooms || null,
      bathrooms: data.bathrooms || null,
      sqft: data.sqft || null,
      yearBuilt: data.yearBuilt || null,
      notes: data.notes || null,
    },
  });

  revalidatePath("/dashboard/buyer/portfolio");
  return property;
}

export async function updateExternalProperty(
  id: string,
  data: {
    title?: string;
    address?: string;
    city?: string;
    state?: string;
    zip?: string;
    propertyType?: string;
    status?: string;
    purchasePrice?: number;
    currentValue?: number;
    purchaseDate?: string;
    monthlyMortgage?: number;
    monthlyRent?: number;
    bedrooms?: number;
    bathrooms?: number;
    sqft?: number;
    yearBuilt?: number;
    notes?: string;
  }
) {
  const updateData: Record<string, unknown> = {};
  if (data.title !== undefined) updateData.title = data.title;
  if (data.address !== undefined) updateData.address = data.address;
  if (data.city !== undefined) updateData.city = data.city;
  if (data.state !== undefined) updateData.state = data.state;
  if (data.zip !== undefined) updateData.zip = data.zip;
  if (data.propertyType !== undefined) updateData.propertyType = data.propertyType;
  if (data.status !== undefined) updateData.status = data.status;
  if (data.purchasePrice !== undefined) updateData.purchasePrice = data.purchasePrice;
  if (data.currentValue !== undefined) updateData.currentValue = data.currentValue;
  if (data.purchaseDate !== undefined)
    updateData.purchaseDate = data.purchaseDate ? new Date(data.purchaseDate) : null;
  if (data.monthlyMortgage !== undefined) updateData.monthlyMortgage = data.monthlyMortgage;
  if (data.monthlyRent !== undefined) updateData.monthlyRent = data.monthlyRent;
  if (data.bedrooms !== undefined) updateData.bedrooms = data.bedrooms;
  if (data.bathrooms !== undefined) updateData.bathrooms = data.bathrooms;
  if (data.sqft !== undefined) updateData.sqft = data.sqft;
  if (data.yearBuilt !== undefined) updateData.yearBuilt = data.yearBuilt;
  if (data.notes !== undefined) updateData.notes = data.notes;

  const property = await prisma.externalProperty.update({
    where: { id },
    data: updateData,
  });

  revalidatePath("/dashboard/buyer/portfolio");
  return property;
}

export async function deleteExternalProperty(id: string) {
  await prisma.externalProperty.delete({ where: { id } });
  revalidatePath("/dashboard/buyer/portfolio");
}

export async function importPropertiesFromCSV(
  userId: string,
  csvText: string
): Promise<{ imported: number; errors: string[] }> {
  const lines = csvText.trim().split("\n");
  if (lines.length < 2) return { imported: 0, errors: ["CSV must have a header row and at least one data row"] };

  const headers = lines[0].split(",").map((h) => h.trim().toLowerCase().replace(/[^a-z0-9]/g, ""));
  const errors: string[] = [];
  let imported = 0;

  const findCol = (names: string[]) => headers.findIndex((h) => names.includes(h));
  const titleIdx = findCol(["title", "name", "propertyname"]);
  const addressIdx = findCol(["address", "streetaddress"]);
  const cityIdx = findCol(["city"]);
  const stateIdx = findCol(["state"]);
  const zipIdx = findCol(["zip", "zipcode", "postalcode"]);
  const priceIdx = findCol(["purchaseprice", "price", "cost"]);
  const valueIdx = findCol(["currentvalue", "value", "marketvalue"]);

  if (titleIdx === -1 && addressIdx === -1) {
    return { imported: 0, errors: ["CSV must have a 'title' or 'address' column"] };
  }
  if (priceIdx === -1) {
    return { imported: 0, errors: ["CSV must have a 'purchasePrice' or 'price' column"] };
  }

  const mortgageIdx = findCol(["monthlymortgage", "mortgage", "monthlypayment"]);
  const rentIdx = findCol(["monthlyrent", "rent", "rentalincome"]);
  const bedroomsIdx = findCol(["bedrooms", "beds"]);
  const bathroomsIdx = findCol(["bathrooms", "baths"]);
  const sqftIdx = findCol(["sqft", "squarefeet", "size"]);
  const yearIdx = findCol(["yearbuilt", "year"]);
  const typeIdx = findCol(["propertytype", "type"]);

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(",").map((c) => c.trim());
    if (cols.length < 2) continue;

    const parseNum = (idx: number) => {
      if (idx === -1 || !cols[idx]) return undefined;
      const n = parseFloat(cols[idx].replace(/[$,]/g, ""));
      return isNaN(n) ? undefined : n;
    };

    const title = titleIdx !== -1 ? cols[titleIdx] : cols[addressIdx] || `Import #${i}`;
    const address = addressIdx !== -1 ? cols[addressIdx] : "";
    const purchasePrice = parseNum(priceIdx);

    if (!purchasePrice) {
      errors.push(`Row ${i + 1}: invalid purchase price`);
      continue;
    }

    try {
      await prisma.externalProperty.create({
        data: {
          userId,
          title,
          address: address || "N/A",
          city: cityIdx !== -1 ? cols[cityIdx] || "N/A" : "N/A",
          state: stateIdx !== -1 ? cols[stateIdx] || "N/A" : "N/A",
          zip: zipIdx !== -1 ? cols[zipIdx] || "00000" : "00000",
          purchasePrice,
          currentValue: parseNum(valueIdx) || purchasePrice,
          monthlyMortgage: parseNum(mortgageIdx) || null,
          monthlyRent: parseNum(rentIdx) || null,
          bedrooms: bedroomsIdx !== -1 ? parseInt(cols[bedroomsIdx]) || null : null,
          bathrooms: bathroomsIdx !== -1 ? parseFloat(cols[bathroomsIdx]) || null : null,
          sqft: sqftIdx !== -1 ? parseInt(cols[sqftIdx]) || null : null,
          yearBuilt: yearIdx !== -1 ? parseInt(cols[yearIdx]) || null : null,
          propertyType: typeIdx !== -1 ? mapPropertyType(cols[typeIdx]) : "SINGLE_FAMILY",
        },
      });
      imported++;
    } catch {
      errors.push(`Row ${i + 1}: failed to import`);
    }
  }

  revalidatePath("/dashboard/buyer/portfolio");
  return { imported, errors };
}

function mapPropertyType(raw: string): string {
  const normalized = raw?.toLowerCase().replace(/[^a-z]/g, "") || "";
  if (normalized.includes("multi")) return "MULTI_FAMILY";
  if (normalized.includes("condo")) return "CONDO";
  if (normalized.includes("town")) return "TOWNHOUSE";
  if (normalized.includes("commercial")) return "COMMERCIAL";
  if (normalized.includes("land")) return "LAND";
  return "SINGLE_FAMILY";
}
