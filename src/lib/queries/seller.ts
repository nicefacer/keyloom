import { prisma } from "@/lib/prisma";

export async function getSellerDashboardData(sellerId: string) {
  const [properties, agreements, payments, offers, beneficiaries, notifications] =
    await Promise.all([
      prisma.property.findMany({
        where: { sellerId },
        include: { offers: true },
        orderBy: { createdAt: "desc" },
      }),
      prisma.agreement.findMany({
        where: { sellerId },
        include: {
          property: true,
          buyer: { include: { healthScores: { orderBy: { calculatedAt: "desc" }, take: 1 } } },
          payments: { orderBy: { dueDate: "desc" } },
        },
      }),
      prisma.payment.findMany({
        where: { sellerId },
        include: { agreement: { include: { property: true } }, buyer: true },
        orderBy: { dueDate: "desc" },
      }),
      prisma.offer.findMany({
        where: { property: { sellerId } },
        include: {
          property: true,
          buyer: {
            include: {
              healthScores: { orderBy: { calculatedAt: "desc" }, take: 1 },
              profile: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.beneficiary.findMany({
        where: { userId: sellerId },
        orderBy: { isPrimary: "desc" },
      }),
      prisma.notification.findMany({
        where: { userId: sellerId },
        orderBy: { createdAt: "desc" },
        take: 10,
      }),
    ]);

  const totalPortfolioValue = properties.reduce((sum, p) => sum + p.price, 0);
  const activeAgreements = agreements.filter((a) => a.status === "ACTIVE");

  const totalPaid = payments
    .filter((p) => p.status === "PAID" || p.status === "LATE")
    .reduce((sum, p) => sum + p.amount + p.lateFee, 0);

  const totalRemaining = activeAgreements.reduce((sum, a) => {
    const agreementPayments = payments.filter(
      (p) => p.agreementId === a.id && (p.status === "PAID" || p.status === "LATE")
    );
    const paid = agreementPayments.reduce((s, p) => s + p.amount, 0) + a.downPayment;
    return sum + (a.property.price - paid);
  }, 0);

  const monthlyExpected = activeAgreements.reduce(
    (sum, a) => sum + a.monthlyPayment,
    0
  );

  const thisMonth = new Date();
  thisMonth.setDate(1);
  thisMonth.setHours(0, 0, 0, 0);
  const nextMonthStart = new Date(thisMonth);
  nextMonthStart.setMonth(nextMonthStart.getMonth() + 1);

  const thisMonthPayments = payments.filter(
    (p) =>
      new Date(p.dueDate) >= thisMonth &&
      new Date(p.dueDate) < nextMonthStart
  );
  const monthlyCollected = thisMonthPayments
    .filter((p) => p.status === "PAID" || p.status === "LATE")
    .reduce((sum, p) => sum + p.amount, 0);

  const allPaid = thisMonthPayments.length > 0 &&
    thisMonthPayments.every((p) => p.status === "PAID" || p.status === "LATE");
  const paymentStatus = thisMonthPayments.length === 0
    ? "No payments due"
    : allPaid
      ? "Paid"
      : "Pending";

  const nextPayment = payments.find(
    (p) => p.status === "SCHEDULED" || p.status === "PENDING"
  );

  const paidOffPercent =
    totalPortfolioValue > 0
      ? Math.round(((totalPaid + activeAgreements.reduce((s, a) => s + a.downPayment, 0)) / totalPortfolioValue) * 100)
      : 0;

  return {
    properties,
    agreements,
    payments,
    offers,
    beneficiaries,
    notifications,
    stats: {
      monthlyExpected,
      monthlyCollected,
      paymentStatus,
      totalPortfolioValue,
      totalPaid,
      totalRemaining,
      paidOffPercent,
      activeProperties: properties.filter((p) => p.status === "ACTIVE").length,
      pendingOffers: offers.filter((o) => o.status === "PENDING").length,
      nextPayment: nextPayment
        ? { date: nextPayment.dueDate, amount: nextPayment.amount }
        : null,
    },
  };
}

export async function getSellerProperties(sellerId: string) {
  return prisma.property.findMany({
    where: { sellerId },
    include: {
      offers: { where: { status: "PENDING" } },
      agreements: { where: { status: "ACTIVE" } },
      documents: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getSellerOffers(sellerId: string) {
  return prisma.offer.findMany({
    where: { property: { sellerId } },
    include: {
      property: true,
      buyer: {
        include: {
          healthScores: { orderBy: { calculatedAt: "desc" }, take: 1 },
          profile: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getSellerPayments(sellerId: string) {
  return prisma.payment.findMany({
    where: { sellerId },
    include: {
      agreement: { include: { property: true } },
      buyer: true,
    },
    orderBy: { dueDate: "desc" },
  });
}
