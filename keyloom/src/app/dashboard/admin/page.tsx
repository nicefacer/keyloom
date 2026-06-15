import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";
import { RevenueChart } from "@/components/dashboard/admin/revenue-chart";

export default async function AdminDashboard() {
  const [userCount, propertyCount, agreementCount, paymentStats, recentUsers] =
    await Promise.all([
      prisma.user.count(),
      prisma.property.count(),
      prisma.agreement.count(),
      prisma.payment.aggregate({
        _sum: { amount: true, lateFee: true },
        _count: true,
        where: { status: { in: ["PAID", "LATE"] } },
      }),
      prisma.user.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          createdAt: true,
          identityVerified: true,
        },
      }),
    ]);

  const sellers = await prisma.user.count({ where: { role: "SELLER" } });
  const buyers = await prisma.user.count({ where: { role: "BUYER" } });
  const activeAgreements = await prisma.agreement.count({
    where: { status: "ACTIVE" },
  });
  const activeListings = await prisma.property.count({
    where: { status: "ACTIVE" },
  });
  const defaultedAgreements = await prisma.agreement.count({
    where: { status: "DEFAULTED" },
  });

  const totalRevenue = paymentStats._sum.amount || 0;
  const totalLateFees = paymentStats._sum.lateFee || 0;
  const platformFee = Math.round(totalRevenue * 0.025 * 100) / 100;

  // Monthly revenue data for chart
  const paidPayments = await prisma.payment.findMany({
    where: { status: { in: ["PAID", "LATE"] } },
    select: { amount: true, lateFee: true, paidDate: true },
    orderBy: { paidDate: "asc" },
  });

  const monthlyMap = new Map<string, { collected: number; lateFees: number }>();
  const now = new Date();
  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = d.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
    monthlyMap.set(key, { collected: 0, lateFees: 0 });
  }
  for (const p of paidPayments) {
    if (!p.paidDate) continue;
    const key = new Date(p.paidDate).toLocaleDateString("en-US", {
      month: "short",
      year: "2-digit",
    });
    const entry = monthlyMap.get(key);
    if (entry) {
      entry.collected += p.amount;
      entry.lateFees += p.lateFee;
    }
  }
  const monthlyChartData = Array.from(monthlyMap.entries()).map(
    ([month, { collected, lateFees }]) => ({
      month,
      collected: Math.round(collected),
      fees: Math.round(collected * 0.025),
      lateFees: Math.round(lateFees),
    })
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Admin Overview</h1>
        <p className="text-muted-foreground">
          Platform metrics and management
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-primary/10 bg-white p-6 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">Total Users</p>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" /></svg>
            </div>
          </div>
          <p className="mt-3 text-3xl font-bold">{userCount}</p>
          <div className="mt-2 flex gap-3 text-xs text-muted-foreground">
            <span>{sellers} sellers</span>
            <span>{buyers} buyers</span>
          </div>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-6 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">Properties</p>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5M3.75 3v18m16.5-18v18M5.25 6h1.5M5.25 9h1.5m4.5-3h1.5m-1.5 3h1.5m4.5-3h1.5m-1.5 3h1.5M5.25 15h1.5m4.5 0h1.5m4.5 0h1.5M9.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21" /></svg>
            </div>
          </div>
          <p className="mt-3 text-3xl font-bold">{propertyCount}</p>
          <p className="mt-2 text-xs text-muted-foreground">
            {activeListings} active listings
          </p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-6 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">Agreements</p>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>
            </div>
          </div>
          <p className="mt-3 text-3xl font-bold">{agreementCount}</p>
          <div className="mt-2 flex gap-3 text-xs">
            <span className="text-emerald-600 font-medium">{activeAgreements} active</span>
            {defaultedAgreements > 0 && (
              <span className="text-red-600 font-medium">
                {defaultedAgreements} defaulted
              </span>
            )}
          </div>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-gradient-to-br from-primary/5 to-emerald-50 p-6 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-emerald-600 text-white shadow-sm shadow-primary/20">
              <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
          </div>
          <p className="mt-3 text-3xl font-bold gradient-text">
            {formatCurrency(totalRevenue)}
          </p>
          <div className="mt-2 space-y-0.5 text-xs text-muted-foreground">
            <div className="flex justify-between">
              <span>Platform fees (2.5%)</span>
              <span className="font-medium">{formatCurrency(platformFee)}</span>
            </div>
            <div className="flex justify-between">
              <span>Late fees collected</span>
              <span className="font-medium">{formatCurrency(totalLateFees)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Revenue Trends */}
      <div className="mt-8 rounded-2xl border border-primary/10 bg-white shadow-sm">
        <div className="border-b border-primary/5 px-6 py-4">
          <h2 className="font-semibold">Monthly Revenue Trends</h2>
          <p className="text-xs text-muted-foreground">
            Last 12 months of payment activity
          </p>
        </div>
        <div className="h-72 p-4">
          <RevenueChart data={monthlyChartData} />
        </div>
      </div>

      {/* Quick Links */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { href: "/dashboard/admin/users", label: "Manage Users", desc: "View and manage accounts", icon: "M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" },
          { href: "/dashboard/admin/properties", label: "Moderate Listings", desc: "Review property listings", icon: "M2.25 21h19.5M3.75 3v18m16.5-18v18M5.25 6h1.5M5.25 9h1.5m4.5-3h1.5m-1.5 3h1.5m4.5-3h1.5m-1.5 3h1.5M5.25 15h1.5m4.5 0h1.5m4.5 0h1.5M9.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21" },
          { href: "/dashboard/admin/agreements", label: "Agreement Oversight", desc: "Monitor active deals", icon: "M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" },
          { href: "/dashboard/admin/payments", label: "Payment Monitoring", desc: "Track all platform payments", icon: "M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex items-center gap-4 rounded-2xl border border-primary/10 bg-white p-5 transition-all duration-300 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-emerald-600 group-hover:text-white group-hover:shadow-md group-hover:shadow-primary/20">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d={item.icon} /></svg>
            </div>
            <div>
              <p className="font-medium">{item.label}</p>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Users */}
      <div className="mt-8">
        <h2 className="mb-4 text-lg font-semibold">Recent Users</h2>
        <div className="overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-gradient-to-r from-primary/5 to-emerald-50">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                  Name
                </th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                  Email
                </th>
                <th className="px-4 py-3 text-center font-medium text-muted-foreground">
                  Role
                </th>
                <th className="px-4 py-3 text-center font-medium text-muted-foreground">
                  Verified
                </th>
                <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                  Joined
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/5">
              {recentUsers.map((user) => (
                <tr key={user.id}>
                  <td className="px-4 py-3 font-medium">{user.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {user.email}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                        user.role === "SELLER"
                          ? "bg-primary/10 text-primary"
                          : user.role === "ADMIN"
                            ? "bg-red-100 text-red-700"
                            : "bg-blue-100 text-blue-600"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    {user.identityVerified === "VERIFIED" ? (
                      <span className="text-green-600 text-xs font-medium">
                        Verified
                      </span>
                    ) : (
                      <span className="text-muted-foreground text-xs">
                        {user.identityVerified}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right text-muted-foreground">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
