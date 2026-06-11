import { getMatchedBuyersForProperty } from "@/lib/services/matching";
import { NextResponse } from "next/server";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const matches = await getMatchedBuyersForProperty(id);
  return NextResponse.json(matches);
}
