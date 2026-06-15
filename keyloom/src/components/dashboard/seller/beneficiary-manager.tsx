"use client";

import { addBeneficiary, removeBeneficiary } from "@/lib/actions/seller";
import { useState } from "react";

type Beneficiary = {
  id: string;
  name: string;
  relationship: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  isPrimary: boolean;
  createdAt: string;
  updatedAt: string;
};

export function BeneficiaryManager({
  userId,
  beneficiaries: initial,
}: {
  userId: string;
  beneficiaries: Beneficiary[];
}) {
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleAdd(formData: FormData) {
    setLoading(true);
    try {
      await addBeneficiary({
        userId,
        name: formData.get("name") as string,
        relationship: formData.get("relationship") as "SPOUSE" | "CHILD" | "TRUST" | "OTHER",
        email: (formData.get("email") as string) || undefined,
        phone: (formData.get("phone") as string) || undefined,
        address: (formData.get("address") as string) || undefined,
        isPrimary: formData.get("isPrimary") === "on",
      });
      setShowForm(false);
    } finally {
      setLoading(false);
    }
  }

  async function handleRemove(id: string) {
    await removeBeneficiary(id);
  }

  return (
    <div>
      {initial.length === 0 && !showForm ? (
        <div className="rounded-2xl border border-primary/10 bg-white p-12 text-center">
          <p className="text-lg font-medium">No beneficiaries added</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Add a beneficiary to ensure your income stream is protected
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="mt-4 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            + Add Beneficiary
          </button>
        </div>
      ) : (
        <>
          <div className="space-y-3">
            {initial.map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between rounded-2xl border border-primary/10 bg-white p-5"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold">{b.name}</p>
                    {b.isPrimary && (
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                        Primary
                      </span>
                    )}
                    <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium">
                      {b.relationship}
                    </span>
                  </div>
                  <div className="mt-1 flex gap-4 text-sm text-muted-foreground">
                    {b.email && <span>{b.email}</span>}
                    {b.phone && <span>{b.phone}</span>}
                  </div>
                </div>
                <button
                  onClick={() => handleRemove(b.id)}
                  className="text-sm text-red-600 hover:underline"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {!showForm && (
            <button
              onClick={() => setShowForm(true)}
              className="mt-4 rounded-lg border px-4 py-2.5 text-sm font-medium hover:bg-muted"
            >
              + Add Another
            </button>
          )}
        </>
      )}

      {showForm && (
        <form
          action={handleAdd}
          className="mt-4 space-y-4 rounded-2xl border border-primary/10 bg-white p-6"
        >
          <h3 className="font-semibold">Add Beneficiary</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">Name</label>
              <input
                name="name"
                required
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">
                Relationship
              </label>
              <select
                name="relationship"
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              >
                <option value="SPOUSE">Spouse</option>
                <option value="CHILD">Child</option>
                <option value="TRUST">Trust</option>
                <option value="OTHER">Other</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Email</label>
              <input
                name="email"
                type="email"
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Phone</label>
              <input
                name="phone"
                type="tel"
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-medium">Address</label>
              <input
                name="address"
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="isPrimary" className="rounded" />
            Set as primary beneficiary
          </label>
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              {loading ? "Adding..." : "Add Beneficiary"}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
