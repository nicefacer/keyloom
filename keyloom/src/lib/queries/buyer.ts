import { prisma } from "@/lib/prisma";

export async function getBuyerDashboardData(buyerId: string) {
  const [agreements, payments, offers, healthScores, notifications, documents] =
    await Promise.all([
      prisma.agreement.findMany({
        where: { buyerId },
        include: {
          property: true,
          seller: true,
          payments: { orderBy: { dueDate: "desc" } },
        },
      }),
      prisma.payment.findMany({
        where: { buyerId },
        include: { agreement: { include: { property: true } }, seller: true },
        orderBy: { dueDate: "desc" },
      }),
      prisma.offer.findMany({
        where: { buyerId },
        include: { property: { include: { seller: true } } },
        orderBy: { createdAt: "desc" },
      }),
      prisma.buyerHealthScore.findMany({
        where: { buyerId },
        orderBy: { calculatedAt: "desc" },
        take: 5,
      }),
      prisma.notification.findMany({
        where: { userId: buyerId },
        orderBy: { createdAt: "desc" },
        take: 10,
      }),
      prisma.document.findMany({
        where: { userId: buyerId },
        orderBy: { uploadedAt: "desc" },
      }),
    ]);

  const activeAgreements = agreements.filter((a) => a.status === "ACTIVE");
  const propertiesOwned = activeAgreements.length;

  const totalPaid = payments
    .filter((p) => p.status === "PAID" || p.status === "LATE")
    .reduce((sum, p) => sum + p.amount, 0);

  const totalDownPayments = activeAgreements.reduce(
    (sum, a) => sum + a.downPayment,
    0
  );

  const equityBuilt = totalPaid + totalDownPayments;

  const monthlyObligations = activeAgreements.reduce(
    (sum, a) => sum + a.monthlyPayment,
    0
  );

  const nextPayment = payments.find(
    (p) => p.status === "SCHEDULED" || p.status === "PENDING"
  );

  const totalPropertyValue = activeAgreements.reduce(
    (sum, a) => sum + a.property.price,
    0
  );

  const totalOnTime = payments.filter((p) => p.status === "PAID").length;
  const totalPaymentsMade = payments.filter(
    (p) => p.status === "PAID" || p.status === "LATE"
  ).length;
  const onTimeRate =
    totalPaymentsMade > 0
      ? Math.round((totalOnTime / totalPaymentsMade) * 100)
      : 100;

  const latestScore = healthScores[0];

  const portfolioProgress = activeAgreements.map((a) => {
    const agreementPaid = payments
      .filter(
        (p) =>
          p.agreementId === a.id &&
          (p.status === "PAID" || p.status === "LATE")
      )
      .reduce((sum, p) => sum + p.amount, 0);
    const totalPaidForProperty = agreementPaid + a.downPayment;
    const completionPercent =
      a.property.price > 0
        ? Math.round((totalPaidForProperty / a.property.price) * 100)
        : 0;

    return {
      agreementId: a.id,
      property: a.property,
      seller: a.seller,
      totalPrice: a.property.price,
      totalPaid: totalPaidForProperty,
      remaining: a.property.price - totalPaidForProperty,
      completionPercent,
      monthlyPayment: a.monthlyPayment,
      downPayment: a.downPayment,
      termYears: a.termYears,
      startDate: a.startDate,
    };
  });

  return {
    agreements,
    payments,
    offers,
    healthScores,
    notifications,
    documents,
    portfolioProgress,
    stats: {
      propertiesOwned,
      equityBuilt,
      monthlyObligations,
      totalPropertyValue,
      onTimeRate,
      nextPayment: nextPayment
        ? { date: nextPayment.dueDate, amount: nextPayment.amount }
        : null,
      latestScore: latestScore
        ? {
            score: latestScore.score,
            paymentHistory: latestScore.paymentHistory,
            incomeVerification: latestScore.incomeVerification,
            employmentStability: latestScore.employmentStability,
            platformBehavior: latestScore.platformBehavior,
          }
        : null,
    },
  };
}

export async function getDiscoverProperties(filters?: {
  state?: string;
  minPrice?: number;
  maxPrice?: number;
  maxMonthly?: number;
  propertyType?: string;
}) {
  const where: Record<string, unknown> = { status: "ACTIVE" };

  if (filters?.state) where.state = filters.state;
  if (filters?.propertyType) where.propertyType = filters.propertyType;
  if (filters?.minPrice || filters?.maxPrice) {
    where.price = {
      ...(filters.minPrice ? { gte: filters.minPrice } : {}),
      ...(filters.maxPrice ? { lte: filters.maxPrice } : {}),
    };
  }
  if (filters?.maxMonthly) {
    where.monthlyPayment = { lte: filters.maxMonthly };
  }

  return prisma.property.findMany({
    where,
    include: {
      seller: { include: { profile: true } },
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getPropertyDetail(propertyId: string) {
  return prisma.property.findUnique({
    where: { id: propertyId },
    include: {
      seller: { include: { profile: true } },
      documents: { where: { type: { in: ["INSPECTION", "TITLE", "DISCLOSURE"] } } },
    },
  });
}

export async function getBuyerPayments(buyerId: string) {
  return prisma.payment.findMany({
    where: { buyerId },
    include: {
      agreement: { include: { property: true } },
      seller: true,
    },
    orderBy: { dueDate: "desc" },
  });
}

export async function getBuyerDocuments(buyerId: string) {
  return prisma.document.findMany({
    where: { userId: buyerId },
    orderBy: { uploadedAt: "desc" },
  });
}
