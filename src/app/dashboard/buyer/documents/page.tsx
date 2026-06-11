import { getDemoBuyer } from "@/lib/demo-user";
import { getBuyerDocuments } from "@/lib/queries/buyer";
import { redirect } from "next/navigation";

const typeLabels: Record<string, string> = {
  CONTRACT: "Contract",
  INSPECTION: "Inspection Report",
  TITLE: "Title Document",
  TAX: "Tax Document",
  DISCLOSURE: "Disclosure",
  OTHER: "Other",
};

export default async function BuyerDocuments() {
  const user = await getDemoBuyer();
  if (!user) redirect("/login");

  const documents = await getBuyerDocuments(user.id);

  const grouped = documents.reduce(
    (acc, doc) => {
      const type = doc.type;
      if (!acc[type]) acc[type] = [];
      acc[type].push(doc);
      return acc;
    },
    {} as Record<string, typeof documents>
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Document Vault</h1>
        <p className="text-muted-foreground">
          Your contracts, inspections, and legal documents
        </p>
      </div>

      {documents.length === 0 ? (
        <div className="rounded-xl border bg-card p-12 text-center">
          <p className="text-lg font-medium">No documents yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Documents will appear here once you have active agreements
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(grouped).map(([type, docs]) => (
            <div key={type}>
              <h2 className="mb-3 text-lg font-semibold">
                {typeLabels[type] || type}
              </h2>
              <div className="space-y-2">
                {docs.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between rounded-xl border bg-card p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-sm font-bold">
                        {type === "CONTRACT"
                          ? "C"
                          : type === "INSPECTION"
                            ? "I"
                            : type === "TITLE"
                              ? "T"
                              : type === "TAX"
                                ? "$"
                                : "D"}
                      </div>
                      <div>
                        <p className="font-medium">{doc.name}</p>
                        <p className="text-xs text-muted-foreground">
                          Uploaded{" "}
                          {new Date(doc.uploadedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <a
                      href={doc.url}
                      className="text-sm font-medium text-primary hover:underline"
                    >
                      View
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
