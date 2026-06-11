import { paymentService } from "@/lib/services/payments";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { paymentId } = await request.json();
  if (!paymentId) {
    return NextResponse.json({ error: "paymentId is required" }, { status: 400 });
  }

  const payment = await prisma.payment.findUnique({
    where: { id: paymentId },
  });
  if (!payment) {
    return NextResponse.json({ error: "Payment not found" }, { status: 404 });
  }
  if (payment.status === "PAID") {
    return NextResponse.json({ error: "Payment already processed" }, { status: 400 });
  }

  const result = await paymentService.createPaymentIntent({
    paymentId: payment.id,
    amount: payment.amount,
    buyerId: payment.buyerId,
    sellerId: payment.sellerId,
  });

  return NextResponse.json(result);
}
