import { prisma } from "@/lib/prisma";
import { UserActions } from "@/components/dashboard/admin/user-actions";
import { SearchFilterBar } from "@/components/dashboard/admin/search-filter-bar";
import { Prisma } from "@prisma/client";

export default async function AdminUsers({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; role?: string }>;
}) {
  const { q, role } = await searchParams;

  const where: Prisma.UserWhereInput = {};
  if (q) {
    where.OR = [
      { name: { contains: q } },
      { email: { contains: q } },
    ];
  }
  if (role && ["SELLER", "BUYER", "ADMIN"].includes(role)) {
    where.role = role as "SELLER" | "BUYER" | "ADMIN";
  }

  const users = await prisma.user.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: {
      _count: {
        select: {
          properties: true,
          offers: true,
          sellerAgreements: true,
          buyerAgreements: true,
        },
      },
    },
  });

  const totalCount = await prisma.user.count();

  const roleColors: Record<string, string> = {
    SELLER: "bg-primary/10 text-primary",
    BUYER: "bg-blue-100 text-blue-600",
    ADMIN: "bg-red-100 text-red-700",
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">User Management</h1>
        <p className="text-muted-foreground">
          {totalCount} registered users
          {(q || role) && ` · ${users.length} matching`}
        </p>
      </div>

      <SearchFilterBar
        placeholder="Search by name or email..."
        filterKey="role"
        filterLabel="Role"
        filterOptions={[
          { label: "Seller", value: "SELLER" },
          { label: "Buyer", value: "BUYER" },
          { label: "Admin", value: "ADMIN" },
        ]}
      />

      {users.length === 0 ? (
        <div className="rounded-xl border bg-card p-12 text-center">
          <p className="text-lg font-medium text-muted-foreground">
            {q || role ? "No users match your search" : "No users yet"}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {q || role
              ? "Try adjusting your search or filters."
              : "Users will appear here once they register."}
          </p>
        </div>
      ) : (
      <div className="overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-gradient-to-r from-primary/5 to-emerald-50">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                User
              </th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground">
                Role
              </th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground">
                Identity
              </th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground">
                Income
              </th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground">
                Properties
              </th>
              <th className="px-4 py-3 text-center font-medium text-muted-foreground">
                Agreements
              </th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                Joined
              </th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-primary/5">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-muted/30">
                <td className="px-4 py-3">
                  <div>
                    <p className="font-medium">{user.name || "Unnamed"}</p>
                    <p className="text-xs text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </td>
                <td className="px-4 py-3 text-center">
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${roleColors[user.role] || "bg-gray-100 text-gray-600"}`}
                  >
                    {user.role}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <VerificationBadge status={user.identityVerified} />
                </td>
                <td className="px-4 py-3 text-center">
                  <VerificationBadge status={user.incomeVerified} />
                </td>
                <td className="px-4 py-3 text-center text-muted-foreground">
                  {user._count.properties || user._count.offers || 0}
                </td>
                <td className="px-4 py-3 text-center text-muted-foreground">
                  {user._count.sellerAgreements + user._count.buyerAgreements}
                </td>
                <td className="px-4 py-3 text-right text-muted-foreground">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-3 text-right">
                  <UserActions
                    userId={user.id}
                    role={user.role}
                    identityVerified={user.identityVerified}
                    incomeVerified={user.incomeVerified}
                  />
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

function VerificationBadge({ status }: { status: string }) {
  if (status === "VERIFIED") {
    return (
      <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
        Verified
      </span>
    );
  }
  if (status === "PENDING") {
    return (
      <span className="inline-flex items-center rounded-full bg-yellow-100 px-2 py-0.5 text-xs font-medium text-yellow-700">
        Pending
      </span>
    );
  }
  return (
    <span className="text-xs text-muted-foreground">{status}</span>
  );
}
