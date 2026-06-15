import { getDemoSeller } from "@/lib/demo-user";
import { formatCurrency } from "@/lib/utils";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { SigningFlow } from "@/components/dashboard/documents/signing-flow";
import { GenerateStatement } from "@/components/dashboard/payments/generate-statement";

export default async function SellerAgreements() {
  const user = await getDemoSeller();
  if (!user) redirect("/login");

  const agreements = await prisma.agreement.findMany({
    where: { sellerId: user.id },
    include: {
      property: true,
      buyer: true,
      payments: { orderBy: { dueDate: "desc" }, take: 3 },
    },
    orderBy: { createdAt: "desc" },
  });

  const statusColors: Record<string, string> = {
    DRAFT: "bg-gray-100 text-gray-700",
    PENDING_SIGNATURES: "bg-yellow-100 text-yellow-700",
    ACTIVE: "bg-green-100 text-green-700",
    COMPLETED: "bg-blue-100 text-blue-700",
    DEFAULTED: "bg-red-100 text-red-700",
    TERMINATED: "bg-red-100 text-red-700",
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Agreements</h1>
        <p className="text-muted-foreground">
          Manage your seller-financed agreements and e-signatures
        </p>
      </div>

      {agreements.length === 0 ? (
        <div className="rounded-xl border bg-card p-12 text-center">
          <p className="text-lg font-medium">No agreements yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Accept an offer to create your first agreement
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {agreements.map((agreement) => (
            <div key={agreement.id} className="rounded-2xl border border-primary/10 bg-white shadow-sm">
              <div className="border-b p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">
                      {agreement.property.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {agreement.property.address}, {agreement.property.city},{" "}
                      {agreement.property.state}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Buyer: {agreement.buyer.name}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[agreement.status] || "bg-gray-100 text-gray-700"}`}
                  >
                    {agreement.status.replace("_", " ")}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-5">
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Purchase Price
                    </p>
                    <p className="font-medium">
                      {formatCurrency(agreement.property.price)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Down Payment
                    </p>
                    <p className="font-medium">
                      {formatCurrency(agreement.downPayment)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Monthly</p>
                    <p className="font-medium">
                      {formatCurrency(agreement.monthlyPayment)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Term</p>
                    <p className="font-medium">{agreement.termYears} years</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Interest Rate
                    </p>
                    <p className="font-medium">{agreement.interestRate}%</p>
                  </div>
                </div>

                <div className="mt-4">
                  <GenerateStatement
                    agreementId={agreement.id}
                    propertyTitle={agreement.property.title}
                  />
                </div>
              </div>

              <div className="p-6">
                <SigningFlow agreementId={agreement.id} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
