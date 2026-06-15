import { getDemoSeller } from "@/lib/demo-user";
import { redirect } from "next/navigation";
import { getOrCreateWallet } from "@/lib/actions/wallet";
import { getOrCreateSubscription } from "@/lib/actions/subscription";
import { SubscriptionPlans } from "@/components/dashboard/subscription/subscription-plans";

export default async function SellerSubscriptionPage() {
  const user = await getDemoSeller();
  if (!user) redirect("/login");

  const [wallet, subscription] = await Promise.all([
    getOrCreateWallet(user.id),
    getOrCreateSubscription(user.id),
  ]);

  const serializedSub = {
    ...subscription,
    startDate: subscription.startDate.toISOString(),
    endDate: subscription.endDate?.toISOString() || null,
    cancelledAt: subscription.cancelledAt?.toISOString() || null,
    trialEndsAt: subscription.trialEndsAt?.toISOString() || null,
    createdAt: subscription.createdAt.toISOString(),
    updatedAt: subscription.updatedAt.toISOString(),
  };

  return (
    <SubscriptionPlans
      userId={user.id}
      subscription={serializedSub}
      walletBalance={wallet.balance}
      role="seller"
    />
  );
}
