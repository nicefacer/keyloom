import { PropertyForm } from "@/components/dashboard/seller/property-form";
import { getDemoSeller } from "@/lib/demo-user";
import { redirect } from "next/navigation";

export default async function NewProperty() {
  const user = await getDemoSeller();
  if (!user) redirect("/login");

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">List a Property</h1>
        <p className="text-muted-foreground">
          Add your property details and financing terms
        </p>
      </div>
      <PropertyForm sellerId={user.id} />
    </div>
  );
}
