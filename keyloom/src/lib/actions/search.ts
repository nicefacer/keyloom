"use server";

import { prisma } from "@/lib/prisma";

export type SearchResult = {
  type: "property" | "user" | "agreement" | "listing";
  id: string;
  title: string;
  subtitle: string;
  href: string;
};

export async function globalSearch(query: string, role: string): Promise<SearchResult[]> {
  if (!query || query.length < 2) return [];
  const results: SearchResult[] = [];
  const q = query.toLowerCase();

  const [properties, users, agreements, listings] = await Promise.all([
    prisma.property.findMany({
      where: {
        OR: [
          { title: { contains: q } },
          { city: { contains: q } },
          { state: { contains: q } },
          { address: { contains: q } },
        ],
      },
      take: 5,
      select: { id: true, title: true, city: true, state: true, status: true },
    }),
    role === "admin"
      ? prisma.user.findMany({
          where: {
            OR: [
              { name: { contains: q } },
              { email: { contains: q } },
            ],
          },
          take: 5,
          select: { id: true, name: true, email: true, role: true },
        })
      : Promise.resolve([]),
    prisma.agreement.findMany({
      where: {
        OR: [
          { property: { title: { contains: q } } },
          { buyer: { name: { contains: q } } },
          { seller: { name: { contains: q } } },
        ],
      },
      take: 5,
      include: {
        property: { select: { title: true } },
        buyer: { select: { name: true } },
        seller: { select: { name: true } },
      },
    }),
    prisma.marketplaceListing.findMany({
      where: {
        OR: [
          { title: { contains: q } },
          { propertyCity: { contains: q } },
          { propertyState: { contains: q } },
        ],
      },
      take: 5,
      select: { id: true, title: true, propertyCity: true, propertyState: true },
    }),
  ]);

  const basePath = `/dashboard/${role}`;

  for (const p of properties) {
    results.push({
      type: "property",
      id: p.id,
      title: p.title,
      subtitle: `${p.city}, ${p.state} · ${p.status}`,
      href: role === "buyer" ? `${basePath}/discover/${p.id}` : role === "admin" ? `/dashboard/admin/properties` : `${basePath}/properties`,
    });
  }

  for (const u of users) {
    results.push({
      type: "user",
      id: u.id,
      title: u.name || u.email,
      subtitle: `${u.role} · ${u.email}`,
      href: `/dashboard/admin/users`,
    });
  }

  for (const a of agreements) {
    results.push({
      type: "agreement",
      id: a.id,
      title: a.property.title,
      subtitle: `${a.seller.name} → ${a.buyer.name} · ${a.status}`,
      href: role === "admin" ? `/dashboard/admin/agreements` : `${basePath}/agreements`,
    });
  }

  for (const l of listings) {
    results.push({
      type: "listing",
      id: l.id,
      title: l.title,
      subtitle: `${l.propertyCity}, ${l.propertyState}`,
      href: `${basePath}/marketplace`,
    });
  }

  return results.slice(0, 10);
}
