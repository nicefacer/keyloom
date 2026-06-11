import { getAIProvider } from "@/lib/services/ai";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const { propertyPrice, askingMonthly, buyerBudget } = body;

  if (!propertyPrice || !askingMonthly) {
    return NextResponse.json(
      { error: "propertyPrice and askingMonthly are required" },
      { status: 400 }
    );
  }

  const ai = await getAIProvider();
  const response = await ai.suggestNegotiation({
    propertyPrice: Number(propertyPrice),
    askingMonthly: Number(askingMonthly),
    buyerBudget: buyerBudget ? Number(buyerBudget) : undefined,
  });

  return NextResponse.json(response);
}
