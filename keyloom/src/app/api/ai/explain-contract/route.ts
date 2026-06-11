import { getAIProvider } from "@/lib/services/ai";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { terms } = await request.json();
  if (!terms || typeof terms !== "object") {
    return NextResponse.json({ error: "Contract terms are required" }, { status: 400 });
  }

  const ai = await getAIProvider();
  const response = await ai.explainContract(terms);

  return NextResponse.json(response);
}
