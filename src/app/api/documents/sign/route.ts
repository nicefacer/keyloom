import { documentService } from "@/lib/services/documents";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { agreementId, action } = await request.json();
  if (!agreementId) {
    return NextResponse.json({ error: "agreementId is required" }, { status: 400 });
  }

  const agreement = await prisma.agreement.findUnique({
    where: { id: agreementId },
    include: { buyer: true, property: true },
  });
  if (!agreement) {
    return NextResponse.json({ error: "Agreement not found" }, { status: 404 });
  }

  if (action === "complete") {
    const result = await documentService.completeSignature(agreementId);
    return NextResponse.json(result);
  }

  const result = await documentService.createSigningRequest({
    agreementId,
    signerEmail: agreement.buyer.email,
    signerName: agreement.buyer.name || "Buyer",
    documentName: agreement.property.title,
  });

  return NextResponse.json(result);
}
