import { prisma } from "@/lib/prisma";

export type PaymentIntentResult = {
  id: string;
  status: "succeeded" | "pending" | "failed";
  transactionId: string;
  amount: number;
  processingFee: number;
};

export interface PaymentService {
  createPaymentIntent(params: {
    paymentId: string;
    amount: number;
    buyerId: string;
    sellerId: string;
  }): Promise<PaymentIntentResult>;

  generatePaymentSchedule(params: {
    agreementId: string;
    monthlyPayment: number;
    termYears: number;
    startDate: Date;
  }): Promise<{ count: number }>;

  generateStatement(params: {
    agreementId: string;
    sellerId: string;
    buyerId: string;
  }): Promise<string>;
}

class MockPaymentService implements PaymentService {
  async createPaymentIntent(params: {
    paymentId: string;
    amount: number;
    buyerId: string;
    sellerId: string;
  }): Promise<PaymentIntentResult> {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const transactionId = `txn_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
    const processingFee = Math.round(params.amount * 0.029 * 100) / 100;

    await prisma.payment.update({
      where: { id: params.paymentId },
      data: {
        status: "PAID",
        paidDate: new Date(),
        transactionId,
      },
    });

    await prisma.notification.create({
      data: {
        userId: params.sellerId,
        type: "PAYMENT_RECEIVED",
        title: "Payment Received",
        message: `Payment of $${params.amount.toLocaleString()} has been received.`,
      },
    });

    return {
      id: params.paymentId,
      status: "succeeded",
      transactionId,
      amount: params.amount,
      processingFee,
    };
  }

  async generatePaymentSchedule(params: {
    agreementId: string;
    monthlyPayment: number;
    termYears: number;
    startDate: Date;
  }): Promise<{ count: number }> {
    const agreement = await prisma.agreement.findUnique({
      where: { id: params.agreementId },
    });
    if (!agreement) throw new Error("Agreement not found");

    const totalPayments = params.termYears * 12;
    const payments = [];

    for (let i = 0; i < totalPayments; i++) {
      const dueDate = new Date(params.startDate);
      dueDate.setMonth(dueDate.getMonth() + i);
      dueDate.setDate(1);

      payments.push({
        agreementId: params.agreementId,
        sellerId: agreement.sellerId,
        buyerId: agreement.buyerId,
        amount: params.monthlyPayment,
        dueDate,
        status: "SCHEDULED" as const,
      });
    }

    await prisma.payment.createMany({ data: payments });

    await prisma.agreement.update({
      where: { id: params.agreementId },
      data: {
        paymentSchedule: {
          totalPayments,
          monthlyAmount: params.monthlyPayment,
          startDate: params.startDate.toISOString(),
          generatedAt: new Date().toISOString(),
        },
      },
    });

    return { count: totalPayments };
  }

  async generateStatement(params: {
    agreementId: string;
    sellerId: string;
    buyerId: string;
  }): Promise<string> {
    const agreement = await prisma.agreement.findUnique({
      where: { id: params.agreementId },
      include: { property: true, buyer: true, seller: true },
    });
    if (!agreement) throw new Error("Agreement not found");

    const payments = await prisma.payment.findMany({
      where: { agreementId: params.agreementId },
      orderBy: { dueDate: "asc" },
    });

    const paidPayments = payments.filter(
      (p) => p.status === "PAID" || p.status === "LATE"
    );
    const totalPaid = paidPayments.reduce((sum, p) => sum + p.amount + p.lateFee, 0);
    const totalLateFees = paidPayments.reduce((sum, p) => sum + p.lateFee, 0);
    const remaining = agreement.property.price - agreement.downPayment - totalPaid + totalLateFees;

    const header = [
      "KEYLOOM PAYMENT STATEMENT",
      "========================",
      "",
      `Property: ${agreement.property.title}`,
      `Address: ${agreement.property.address}, ${agreement.property.city}, ${agreement.property.state} ${agreement.property.zip}`,
      `Seller: ${agreement.seller.name}`,
      `Buyer: ${agreement.buyer.name}`,
      `Agreement ID: ${agreement.id}`,
      `Generated: ${new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}`,
      "",
      "SUMMARY",
      "-------",
      `Purchase Price: $${agreement.property.price.toLocaleString()}`,
      `Down Payment: $${agreement.downPayment.toLocaleString()}`,
      `Monthly Payment: $${agreement.monthlyPayment.toLocaleString()}/mo`,
      `Term: ${agreement.termYears} years`,
      `Total Paid (excl. down): $${(totalPaid - totalLateFees).toLocaleString()}`,
      `Late Fees Paid: $${totalLateFees.toLocaleString()}`,
      `Remaining Balance: $${remaining.toLocaleString()}`,
      "",
      "PAYMENT HISTORY",
      "---------------",
      "Date,Amount,Late Fee,Status,Transaction ID",
    ].join("\n");

    const rows = payments
      .filter((p) => p.status !== "SCHEDULED")
      .map(
        (p) =>
          `${new Date(p.dueDate).toLocaleDateString()},$${p.amount.toLocaleString()},$${p.lateFee.toLocaleString()},${p.status},${p.transactionId || "N/A"}`
      )
      .join("\n");

    return header + "\n" + rows;
  }
}

export const paymentService: PaymentService = new MockPaymentService();
