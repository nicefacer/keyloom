import { getDemoBuyer } from "@/lib/demo-user";
import { redirect } from "next/navigation";
import { getOrCreateWallet } from "@/lib/actions/wallet";
import { WalletDashboard } from "@/components/dashboard/wallet/wallet-dashboard";

export default async function BuyerWalletPage() {
  const user = await getDemoBuyer();
  if (!user) redirect("/login");

  const wallet = await getOrCreateWallet(user.id);

  const serialized = {
    ...wallet,
    createdAt: wallet.createdAt.toISOString(),
    updatedAt: wallet.updatedAt.toISOString(),
    transactions: wallet.transactions.map((t) => ({
      ...t,
      createdAt: t.createdAt.toISOString(),
      updatedAt: t.updatedAt.toISOString(),
      metadata: null,
    })),
  };

  return (
    <WalletDashboard
      userId={user.id}
      wallet={serialized}
      role="buyer"
    />
  );
}
