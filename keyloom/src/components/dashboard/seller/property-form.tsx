"use client";

import { createProperty } from "@/lib/actions/seller";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function PropertyForm({ sellerId }: { sellerId: string }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const steps = ["Basic Info", "Details", "Financing", "Review"];

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError("");
    try {
      await createProperty({
        sellerId,
        title: formData.get("title") as string,
        description: formData.get("description") as string,
        address: formData.get("address") as string,
        city: formData.get("city") as string,
        state: formData.get("state") as string,
        zip: formData.get("zip") as string,
        price: Number(formData.get("price")),
        downPayment: Number(formData.get("downPayment")),
        monthlyPayment: Number(formData.get("monthlyPayment")),
        termYears: Number(formData.get("termYears")),
        bedrooms: Number(formData.get("bedrooms")) || undefined,
        bathrooms: Number(formData.get("bathrooms")) || undefined,
        sqft: Number(formData.get("sqft")) || undefined,
        yearBuilt: Number(formData.get("yearBuilt")) || undefined,
        propertyType: formData.get("propertyType") as string,
        estimatedRent: Number(formData.get("estimatedRent")) || undefined,
        propertyTax: Number(formData.get("propertyTax")) || undefined,
        insurance: Number(formData.get("insurance")) || undefined,
        maintenanceEst: Number(formData.get("maintenanceEst")) || undefined,
      });
      router.push("/dashboard/seller/properties");
    } catch {
      setError("Failed to create property. Please check your inputs.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {/* Step indicator */}
      <div className="mb-8 flex gap-2">
        {steps.map((label, i) => (
          <button
            key={label}
            onClick={() => setStep(i)}
            className={`flex-1 rounded-lg border px-3 py-2 text-center text-sm font-medium transition ${
              i === step
                ? "border-primary bg-primary/10 text-primary"
                : i < step
                  ? "border-green-200 bg-green-50 text-green-700"
                  : "text-muted-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <form action={handleSubmit} className="rounded-2xl border border-primary/10 bg-white p-6">
        {/* Step 0: Basic Info */}
        <div className={step === 0 ? "" : "hidden"}>
          <h2 className="mb-4 text-lg font-semibold">Basic Information</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-medium">
                Property Title
              </label>
              <input
                name="title"
                required
                placeholder="e.g., Charming Ranch Home"
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-medium">
                Description
              </label>
              <textarea
                name="description"
                rows={3}
                placeholder="Describe your property..."
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-medium">Address</label>
              <input
                name="address"
                required
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">City</label>
              <input
                name="city"
                required
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1 block text-sm font-medium">State</label>
                <input
                  name="state"
                  required
                  maxLength={2}
                  placeholder="TX"
                  className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">ZIP</label>
                <input
                  name="zip"
                  required
                  className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Step 1: Details */}
        <div className={step === 1 ? "" : "hidden"}>
          <h2 className="mb-4 text-lg font-semibold">Property Details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">Type</label>
              <select
                name="propertyType"
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              >
                <option value="SINGLE_FAMILY">Single Family</option>
                <option value="MULTI_FAMILY">Multi Family</option>
                <option value="CONDO">Condo</option>
                <option value="TOWNHOUSE">Townhouse</option>
                <option value="COMMERCIAL">Commercial</option>
                <option value="LAND">Land</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">
                Year Built
              </label>
              <input
                name="yearBuilt"
                type="number"
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">
                Bedrooms
              </label>
              <input
                name="bedrooms"
                type="number"
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">
                Bathrooms
              </label>
              <input
                name="bathrooms"
                type="number"
                step="0.5"
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">
                Square Feet
              </label>
              <input
                name="sqft"
                type="number"
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Step 2: Financing */}
        <div className={step === 2 ? "" : "hidden"}>
          <h2 className="mb-4 text-lg font-semibold">Financing Terms</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">
                Asking Price ($)
              </label>
              <input
                name="price"
                type="number"
                required
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">
                Down Payment ($)
              </label>
              <input
                name="downPayment"
                type="number"
                required
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">
                Monthly Payment ($)
              </label>
              <input
                name="monthlyPayment"
                type="number"
                required
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">
                Term (years)
              </label>
              <input
                name="termYears"
                type="number"
                required
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">
                Estimated Rent ($/mo)
              </label>
              <input
                name="estimatedRent"
                type="number"
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">
                Property Tax ($/yr)
              </label>
              <input
                name="propertyTax"
                type="number"
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">
                Insurance ($/yr)
              </label>
              <input
                name="insurance"
                type="number"
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">
                Maintenance Est. ($/yr)
              </label>
              <input
                name="maintenanceEst"
                type="number"
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Step 3: Review */}
        <div className={step === 3 ? "" : "hidden"}>
          <h2 className="mb-4 text-lg font-semibold">Review & Submit</h2>
          <p className="text-sm text-muted-foreground">
            Review all the information above, then submit to save as a draft.
            You can publish the listing later.
          </p>
        </div>

        {error && (
          <p className="mt-4 text-sm text-red-600">{error}</p>
        )}

        <div className="mt-6 flex justify-between">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted"
            >
              Back
            </button>
          ) : (
            <div />
          )}
          {step < steps.length - 1 ? (
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              className="rounded-lg bg-primary px-6 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Next
            </button>
          ) : (
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-primary px-6 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              {loading ? "Creating..." : "Create Property"}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
