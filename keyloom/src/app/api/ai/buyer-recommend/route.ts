import { getAIProvider } from "@/lib/services/ai";
import { getDemoBuyer } from "@/lib/demo-user";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const buyer = await getDemoBuyer();
  if (!buyer) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { prompt } = await request.json();
  if (!prompt || typeof prompt !== "string") {
    return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
  }

  const activeProperties = await prisma.property.findMany({
    where: { status: "ACTIVE" },
    select: {
      id: true,
      title: true,
      price: true,
      monthlyPayment: true,
      city: true,
      state: true,
      estimatedRent: true,
      propertyType: true,
    },
  });

  const ai = await getAIProvider();
  const response = await ai.generateResponse(prompt, {
    role: "buyer",
    userId: buyer.id,
    propertyData: { availableProperties: activeProperties },
    additionalContext: `${activeProperties.length} properties currently available on the marketplace.`,
  });

  return NextResponse.json(response);
}
