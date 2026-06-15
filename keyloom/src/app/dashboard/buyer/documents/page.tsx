import { getDemoBuyer } from "@/lib/demo-user";
import { redirect } from "next/navigation";
import { getUserDocuments } from "@/lib/actions/documents";
import { prisma } from "@/lib/prisma";
import { DocumentVault } from "@/components/dashboard/documents/document-vault";

export default async function BuyerDocumentsPage() {
  const user = await getDemoBuyer();
  if (!user) redirect("/login");

  const [documents, agreements] = await Promise.all([
    getUserDocuments(user.id),
    prisma.agreement.findMany({
      where: { buyerId: user.id },
      include: { property: { select: { id: true, title: true } } },
    }),
  ]);

  const properties = agreements.map((a) => ({
    id: a.property.id,
    title: a.property.title,
  }));

  const serialized = documents.map((d) => ({
    ...d,
    uploadedAt: d.uploadedAt.toISOString(),
    property: d.property ? { title: d.property.title, address: d.property.address } : null,
  }));

  return (
    <DocumentVault
      userId={user.id}
      documents={serialized}
      role="buyer"
      properties={properties}
    />
  );
}
