import { checkForDefaults } from "@/lib/services/default-engine";
import { NextResponse } from "next/server";

export async function GET() {
  const results = await checkForDefaults();
  return NextResponse.json({ results, checkedAt: new Date().toISOString() });
}
