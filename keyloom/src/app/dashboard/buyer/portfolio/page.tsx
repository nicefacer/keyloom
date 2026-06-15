import { getDemoBuyer } from "@/lib/demo-user";
import { getBuyerDashboardData } from "@/lib/queries/buyer";
import { redirect } from "next/navigation";
import { getExternalProperties } from "@/lib/actions/portfolio";
import { PortfolioManager } from "@/components/dashboard/portfolio/portfolio-manager";

export default async function BuyerPortfolio() {
  const user = await getDemoBuyer();
  if (!user) redirect("/login");

  const [data, externalProps] = await Promise.all([
    getBuyerDashboardData(user.id),
    getExternalProperties(user.id),
  ]);

  const { portfolioProgress, stats } = data;

  const keyloomProperties = portfolioProgress.map((p) => ({
    ...p,
    property: {
      title: p.property.title,
      address: p.property.address,
      city: p.property.city,
      state: p.property.state,
      zip: p.property.zip,
      estimatedRent: p.property.estimatedRent,
    },
    seller: { name: p.seller.name },
  }));

  const serializedExternal = externalProps.map((p) => ({
    ...p,
    purchaseDate: p.purchaseDate?.toISOString() ?? null,
    createdAt: p.createdAt.toISOString(),
  }));

  return (
    <PortfolioManager
      userId={user.id}
      keyloomProperties={keyloomProperties}
      externalProperties={serializedExternal}
      stats={{
        equityBuilt: stats.equityBuilt,
        totalPropertyValue: stats.totalPropertyValue,
        monthlyObligations: stats.monthlyObligations,
      }}
    />
  );
}
