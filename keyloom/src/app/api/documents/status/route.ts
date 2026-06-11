import { documentService } from "@/lib/services/documents";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const agreementId = searchParams.get("agreementId");

  if (!agreementId) {
    return NextResponse.json({ error: "agreementId is required" }, { status: 400 });
  }

  const status = await documentService.getSigningStatus(agreementId);
  if (!status) {
    return NextResponse.json({ error: "No signing request found" }, { status: 404 });
  }

  return NextResponse.json(status);
}
