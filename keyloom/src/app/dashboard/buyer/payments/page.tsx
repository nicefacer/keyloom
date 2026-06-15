import { getDemoBuyer } from "@/lib/demo-user";
import { getBuyerPayments } from "@/lib/queries/buyer";
import { formatCurrency } from "@/lib/utils";
import { redirect } from "next/navigation";
import { MakePaymentButton } from "@/components/dashboard/payments/make-payment-button";

const statusColors: Record<string, string> = {
  PAID: "bg-green-100 text-green-700",
  LATE: "bg-orange-100 text-orange-700",
  PENDING: "bg-yellow-100 text-yellow-700",
  SCHEDULED: "bg-blue-100 text-blue-700",
  MISSED: "bg-red-100 text-red-700",
  REFUNDED: "bg-purple-100 text-purple-700",
};

export default async function BuyerPayments() {
  const user = await getDemoBuyer();
  if (!user) redirect("/login");

  const payments = await getBuyerPayments(user.id);

  const totalPaid = payments
    .filter((p) => p.status === "PAID" || p.status === "LATE")
    .reduce((sum, p) => sum + p.amount + p.lateFee, 0);
  const upcoming = payments.filter((p) => p.status === "SCHEDULED");
  const lateCount = payments.filter((p) => p.status === "LATE").length;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Payments</h1>
        <p className="text-muted-foreground">
          View your payment history and upcoming obligations
        </p>
      </div>

      {/* Summary */}
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-primary/10 bg-white p-5">
          <p className="text-sm text-muted-foreground">Total Paid</p>
          <p className="mt-1 text-2xl font-bold text-primary">
            {formatCurrency(totalPaid)}
          </p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-5">
          <p className="text-sm text-muted-foreground">Upcoming</p>
          <p className="mt-1 text-2xl font-bold">
            {upcoming.length}
            <span className="text-base font-normal text-muted-foreground">
              {" "}
              scheduled
            </span>
          </p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-5">
          <p className="text-sm text-muted-foreground">Late Payments</p>
          <p className="mt-1 text-2xl font-bold">
            {lateCount}
            <span className="text-base font-normal text-muted-foreground">
              {" "}
              of{" "}
              {payments.filter((p) => p.status !== "SCHEDULED").length}
            </span>
          </p>
        </div>
      </div>

      {payments.length === 0 ? (
        <div className="rounded-xl border bg-card p-12 text-center">
          <p className="text-lg font-medium">No payments yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Your payment history will appear here once you have an active
            agreement
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-gradient-to-r from-primary/5 to-emerald-50">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                  Date
                </th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                  Property
                </th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                  Seller
                </th>
                <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                  Amount
                </th>
                <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                  Late Fee
                </th>
                <th className="px-4 py-3 text-center font-medium text-muted-foreground">
                  Status
                </th>
                <th className="px-4 py-3 text-center font-medium text-muted-foreground">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/5">
              {payments.map((payment) => (
                <tr
                  key={payment.id}
                  className={
                    payment.status === "LATE" ? "bg-orange-50/50" : ""
                  }
                >
                  <td className="px-4 py-3">
                    {new Date(payment.dueDate).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-4 py-3">
                    {payment.agreement.property.title}
                  </td>
                  <td className="px-4 py-3">{payment.seller.name}</td>
                  <td className="px-4 py-3 text-right font-medium">
                    {formatCurrency(payment.amount)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {payment.lateFee > 0 ? (
                      <span className="text-orange-600">
                        {formatCurrency(payment.lateFee)}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">--</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[payment.status] || "bg-gray-100 text-gray-600"}`}
                    >
                      {payment.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    {(payment.status === "SCHEDULED" ||
                      payment.status === "PENDING") && (
                      <MakePaymentButton
                        paymentId={payment.id}
                        amount={payment.amount}
                      />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
