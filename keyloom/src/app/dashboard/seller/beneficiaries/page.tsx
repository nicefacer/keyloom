import { getDemoSeller } from "@/lib/demo-user";
import { getSellerDashboardData } from "@/lib/queries/seller";
import { redirect } from "next/navigation";
import { BeneficiaryManager } from "@/components/dashboard/seller/beneficiary-manager";

export default async function SellerBeneficiaries() {
  const user = await getDemoSeller();
  if (!user) redirect("/login");

  const data = await getSellerDashboardData(user.id);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">
          Beneficiary Center
        </h1>
        <p className="text-muted-foreground">
          Manage who receives your payment stream
        </p>
      </div>

      <div className="mb-6 rounded-xl border border-primary/20 bg-primary/5 p-4">
        <p className="text-sm">
          <span className="font-medium">Important:</span> If a seller passes
          away, payments continue automatically to the designated primary
          beneficiary. Keep this information current.
        </p>
      </div>

      <BeneficiaryManager
        userId={user.id}
        beneficiaries={data.beneficiaries.map((b) => ({
          ...b,
          createdAt: b.createdAt.toISOString(),
          updatedAt: b.updatedAt.toISOString(),
        }))}
      />
    </div>
  );
}
