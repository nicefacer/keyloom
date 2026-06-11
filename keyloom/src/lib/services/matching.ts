import { prisma } from "@/lib/prisma";

export type MatchScore = {
  buyerId: string;
  buyerName: string;
  score: number;
  factors: {
    budgetFit: number;
    paymentCapacity: number;
    verificationLevel: number;
    platformTrust: number;
  };
  healthScore: string | null;
  incomeVerified: boolean;
  identityVerified: boolean;
};

export type PropertyRecommendation = {
  propertyId: string;
  propertyTitle: string;
  city: string;
  state: string;
  price: number;
  monthlyPayment: number;
  score: number;
  factors: {
    affordability: number;
    cashFlowPotential: number;
    locationMatch: number;
    sellerTrust: number;
  };
};

export async function getMatchedBuyersForProperty(
  propertyId: string
): Promise<MatchScore[]> {
  const property = await prisma.property.findUnique({
    where: { id: propertyId },
  });
  if (!property) return [];

  const buyers = await prisma.user.findMany({
    where: { role: "BUYER" },
    include: {
      healthScores: { orderBy: { calculatedAt: "desc" }, take: 1 },
      profile: true,
    },
  });

  return buyers
    .map((buyer) => {
      const hs = buyer.healthScores[0];

      const budgetFit = Math.max(0, 100 - Math.abs(property.price - 250000) / 5000);
      const paymentCapacity = hs
        ? Math.min(100, (hs.paymentHistory + hs.incomeVerification) / 2)
        : 40;
      const verificationLevel =
        (buyer.identityVerified === "VERIFIED" ? 50 : 0) +
        (buyer.incomeVerified === "VERIFIED" ? 50 : 0);
      const platformTrust = hs ? hs.platformBehavior : 30;

      const score = Math.round(
        budgetFit * 0.3 +
          paymentCapacity * 0.3 +
          verificationLevel * 0.2 +
          platformTrust * 0.2
      );

      return {
        buyerId: buyer.id,
        buyerName: buyer.name || "Unknown",
        score,
        factors: {
          budgetFit: Math.round(budgetFit),
          paymentCapacity: Math.round(paymentCapacity),
          verificationLevel,
          platformTrust: Math.round(platformTrust),
        },
        healthScore: hs?.score || null,
        incomeVerified: buyer.incomeVerified === "VERIFIED",
        identityVerified: buyer.identityVerified === "VERIFIED",
      };
    })
    .sort((a, b) => b.score - a.score);
}

export async function getRecommendedProperties(
  buyerId: string
): Promise<PropertyRecommendation[]> {
  const buyer = await prisma.user.findUnique({
    where: { id: buyerId },
    include: { profile: true },
  });
  if (!buyer) return [];

  const properties = await prisma.property.findMany({
    where: { status: "ACTIVE" },
    include: {
      seller: {
        include: { profile: true },
      },
    },
  });

  return properties
    .map((p) => {
      const affordability = Math.max(0, 100 - p.monthlyPayment / 30);
      const cashFlowPotential = p.estimatedRent
        ? Math.min(100, ((p.estimatedRent - p.monthlyPayment) / p.monthlyPayment) * 100 + 50)
        : 50;
      const locationMatch = 70 + Math.random() * 30;
      const sellerTrust =
        p.seller.identityVerified === "VERIFIED" ? 90 : 50;

      const score = Math.round(
        affordability * 0.3 +
          cashFlowPotential * 0.25 +
          locationMatch * 0.2 +
          sellerTrust * 0.25
      );

      return {
        propertyId: p.id,
        propertyTitle: p.title,
        city: p.city,
        state: p.state,
        price: p.price,
        monthlyPayment: p.monthlyPayment,
        score,
        factors: {
          affordability: Math.round(affordability),
          cashFlowPotential: Math.round(cashFlowPotential),
          locationMatch: Math.round(locationMatch),
          sellerTrust,
        },
      };
    })
    .sort((a, b) => b.score - a.score);
}
