import { getDemoSeller } from "@/lib/demo-user";
import { redirect } from "next/navigation";
import { getMarketplaceListings, getUserListings, getUserMarketplaceOffers } from "@/lib/actions/marketplace";
import { DigitalMarketplace } from "@/components/dashboard/marketplace/digital-marketplace";

export default async function SellerMarketplacePage() {
  const user = await getDemoSeller();
  if (!user) redirect("/login");

  const [listings, myListings, myOffers] = await Promise.all([
    getMarketplaceListings(),
    getUserListings(user.id),
    getUserMarketplaceOffers(user.id),
  ]);

  const serializedListings = listings.map((l) => ({
    ...l,
    featuredUntil: l.featuredUntil?.toISOString() ?? null,
    createdAt: l.createdAt.toISOString(),
  }));

  const serializedMyListings = myListings.map((l) => ({
    ...l,
    createdAt: l.createdAt.toISOString(),
  }));

  const serializedMyOffers = myOffers.map((o) => ({
    ...o,
    createdAt: o.createdAt.toISOString(),
    listing: {
      ...o.listing,
    },
  }));

  return (
    <DigitalMarketplace
      userId={user.id}
      userRole={user.role}
      listings={serializedListings}
      myListings={serializedMyListings}
      myOffers={serializedMyOffers}
    />
  );
}
