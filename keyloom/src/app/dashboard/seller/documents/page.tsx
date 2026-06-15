import { getDemoSeller } from "@/lib/demo-user";
import { redirect } from "next/navigation";
import { getUserDocuments } from "@/lib/actions/documents";
import { prisma } from "@/lib/prisma";
import { DocumentVault } from "@/components/dashboard/documents/document-vault";

export default async function SellerDocumentsPage() {
  const user = await getDemoSeller();
  if (!user) redirect("/login");

  const [documents, properties] = await Promise.all([
    getUserDocuments(user.id),
    prisma.property.findMany({
      where: { sellerId: user.id },
      select: { id: true, title: true },
    }),
  ]);

  const serialized = documents.map((d) => ({
    ...d,
    uploadedAt: d.uploadedAt.toISOString(),
    property: d.property ? { title: d.property.title, address: d.property.address } : null,
  }));

  return (
    <DocumentVault
      userId={user.id}
      documents={serialized}
      role="seller"
      properties={properties}
    />
  );
}
