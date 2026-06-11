import { paymentService } from "@/lib/services/payments";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { agreementId } = await request.json();
  if (!agreementId) {
    return NextResponse.json({ error: "agreementId is required" }, { status: 400 });
  }

  const agreement = await prisma.agreement.findUnique({
    where: { id: agreementId },
  });
  if (!agreement) {
    return NextResponse.json({ error: "Agreement not found" }, { status: 404 });
  }

  const result = await paymentService.generatePaymentSchedule({
    agreementId: agreement.id,
    monthlyPayment: agreement.monthlyPayment,
    termYears: agreement.termYears,
    startDate: agreement.startDate || new Date(),
  });

  return NextResponse.json(result);
}
