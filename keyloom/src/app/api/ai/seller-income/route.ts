import { getAIProvider } from "@/lib/services/ai";
import { getDemoSeller } from "@/lib/demo-user";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const seller = await getDemoSeller();
  if (!seller) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { prompt } = await request.json();
  if (!prompt || typeof prompt !== "string") {
    return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
  }

  const properties = await prisma.property.findMany({
    where: { sellerId: seller.id },
    select: { id: true, title: true, price: true, monthlyPayment: true, status: true },
  });

  const ai = await getAIProvider();
  const response = await ai.generateResponse(prompt, {
    role: "seller",
    userId: seller.id,
    propertyData: { properties },
    additionalContext: `Seller has ${properties.length} properties listed. Total portfolio value: $${properties.reduce((sum, p) => sum + p.price, 0).toLocaleString()}.`,
  });

  return NextResponse.json(response);
}
