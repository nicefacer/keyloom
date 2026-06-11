import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";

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
        <div className="rounded-xl border bg-card p-6">
          <p className="text-sm font-medium text-muted-foreground">
            Total Users
          </p>
          <p className="mt-2 text-3xl font-bold">{userCount}</p>
          <div className="mt-2 flex gap-3 text-xs text-muted-foreground">
            <span>{sellers} sellers</span>
            <span>{buyers} buyers</span>
          </div>
        </div>
        <div className="rounded-xl border bg-card p-6">
          <p className="text-sm font-medium text-muted-foreground">
            Properties
          </p>
          <p className="mt-2 text-3xl font-bold">{propertyCount}</p>
          <p className="mt-2 text-xs text-muted-foreground">
            {activeListings} active listings
          </p>
        </div>
        <div className="rounded-xl border bg-card p-6">
          <p className="text-sm font-medium text-muted-foreground">
            Agreements
          </p>
          <p className="mt-2 text-3xl font-bold">{agreementCount}</p>
          <div className="mt-2 flex gap-3 text-xs">
            <span className="text-green-600">{activeAgreements} active</span>
            {defaultedAgreements > 0 && (
              <span className="text-red-600">
                {defaultedAgreements} defaulted
              </span>
            )}
          </div>
        </div>
        <div className="rounded-xl border bg-card p-6">
          <p className="text-sm font-medium text-muted-foreground">
            Total Revenue
          </p>
          <p className="mt-2 text-3xl font-bold text-primary">
            {formatCurrency(totalRevenue)}
          </p>
          <div className="mt-2 space-y-0.5 text-xs text-muted-foreground">
            <div className="flex justify-between">
              <span>Platform fees (2.5%)</span>
              <span>{formatCurrency(platformFee)}</span>
            </div>
            <div className="flex justify-between">
              <span>Late fees collected</span>
              <span>{formatCurrency(totalLateFees)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Link
          href="/dashboard/admin/users"
          className="flex items-center gap-4 rounded-xl border bg-card p-5 transition hover:border-primary/50 hover:shadow-sm"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-lg font-bold text-primary">
            U
          </div>
          <div>
            <p className="font-medium">Manage Users</p>
            <p className="text-sm text-muted-foreground">
              View and manage accounts
            </p>
          </div>
        </Link>
        <Link
          href="/dashboard/admin/properties"
          className="flex items-center gap-4 rounded-xl border bg-card p-5 transition hover:border-primary/50 hover:shadow-sm"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-lg font-bold text-primary">
            P
          </div>
          <div>
            <p className="font-medium">Moderate Listings</p>
            <p className="text-sm text-muted-foreground">
              Review property listings
            </p>
          </div>
        </Link>
        <Link
          href="/dashboard/admin/agreements"
          className="flex items-center gap-4 rounded-xl border bg-card p-5 transition hover:border-primary/50 hover:shadow-sm"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-lg font-bold text-primary">
            A
          </div>
          <div>
            <p className="font-medium">Agreement Oversight</p>
            <p className="text-sm text-muted-foreground">
              Monitor active deals
            </p>
          </div>
        </Link>
      </div>

      {/* Recent Users */}
      <div className="mt-8">
        <h2 className="mb-4 text-lg font-semibold">Recent Users</h2>
        <div className="overflow-hidden rounded-xl border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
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
            <tbody className="divide-y">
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
