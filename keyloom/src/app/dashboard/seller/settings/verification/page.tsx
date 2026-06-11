import { getDemoSeller } from "@/lib/demo-user";
import { redirect } from "next/navigation";
import { VerificationFlow } from "@/components/dashboard/verification-flow";

export default async function SellerVerification() {
  const user = await getDemoSeller();
  if (!user) redirect("/login");

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Verification</h1>
        <p className="text-muted-foreground">
          Complete verification to build trust with buyers
        </p>
      </div>
      <VerificationFlow
        userId={user.id}
        identityVerified={user.identityVerified === "VERIFIED"}
        incomeVerified={user.incomeVerified === "VERIFIED"}
        userName={user.name || ""}
      />
    </div>
  );
}
