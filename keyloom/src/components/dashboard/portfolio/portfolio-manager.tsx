"use client";

import { useState } from "react";
import {
  addExternalProperty,
  updateExternalProperty,
  deleteExternalProperty,
  importPropertiesFromCSV,
} from "@/lib/actions/portfolio";
import { formatCurrency } from "@/lib/utils";

type KeyloomProperty = {
  agreementId: string;
  property: {
    title: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    estimatedRent?: number | null;
  };
  seller: { name: string | null };
  totalPrice: number;
  totalPaid: number;
  remaining: number;
  completionPercent: number;
  monthlyPayment: number;
  downPayment: number;
};

type ExternalProp = {
  id: string;
  title: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  propertyType: string;
  status: string;
  purchasePrice: number;
  currentValue: number;
  purchaseDate: string | null;
  monthlyMortgage: number | null;
  monthlyRent: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  sqft: number | null;
  yearBuilt: number | null;
  notes: string | null;
  createdAt: string;
};

type Props = {
  userId: string;
  keyloomProperties: KeyloomProperty[];
  externalProperties: ExternalProp[];
  stats: {
    equityBuilt: number;
    totalPropertyValue: number;
    monthlyObligations: number;
  };
};

const propertyTypes = [
  { value: "SINGLE_FAMILY", label: "Single Family" },
  { value: "MULTI_FAMILY", label: "Multi Family" },
  { value: "CONDO", label: "Condo" },
  { value: "TOWNHOUSE", label: "Townhouse" },
  { value: "COMMERCIAL", label: "Commercial" },
  { value: "LAND", label: "Land" },
];

const statusOptions = [
  { value: "OWNED", label: "Owned" },
  { value: "SOLD", label: "Sold" },
  { value: "RENTING", label: "Renting Out" },
];

const statusColors: Record<string, string> = {
  OWNED: "bg-green-100 text-green-700",
  SOLD: "bg-gray-100 text-gray-600",
  RENTING: "bg-blue-100 text-blue-700",
};

export function PortfolioManager({ userId, keyloomProperties, externalProperties: initialExternal, stats }: Props) {
  const [external, setExternal] = useState(initialExternal);
  const [tab, setTab] = useState<"all" | "keyloom" | "external">("all");
  const [showAddForm, setShowAddForm] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [csvText, setCsvText] = useState("");
  const [importResult, setImportResult] = useState<{ imported: number; errors: string[] } | null>(null);

  const totalExternalValue = external.reduce((sum, p) => sum + p.currentValue, 0);
  const totalExternalEquity = external.reduce((sum, p) => sum + (p.currentValue - (p.purchasePrice * 0.7)), 0);
  const totalExternalMortgage = external.reduce((sum, p) => sum + (p.monthlyMortgage || 0), 0);
  const totalExternalRent = external.reduce((sum, p) => sum + (p.monthlyRent || 0), 0);

  const combinedValue = stats.totalPropertyValue + totalExternalValue;
  const combinedEquity = stats.equityBuilt + Math.max(0, totalExternalEquity);
  const combinedObligations = stats.monthlyObligations + totalExternalMortgage;

  async function handleAdd(formData: FormData) {
    setLoading(true);
    try {
      const result = await addExternalProperty(userId, {
        title: formData.get("title") as string,
        address: formData.get("address") as string,
        city: formData.get("city") as string,
        state: formData.get("state") as string,
        zip: formData.get("zip") as string,
        propertyType: formData.get("propertyType") as string,
        status: formData.get("status") as string,
        purchasePrice: parseFloat(formData.get("purchasePrice") as string) || 0,
        currentValue: parseFloat(formData.get("currentValue") as string) || 0,
        purchaseDate: (formData.get("purchaseDate") as string) || undefined,
        monthlyMortgage: parseFloat(formData.get("monthlyMortgage") as string) || undefined,
        monthlyRent: parseFloat(formData.get("monthlyRent") as string) || undefined,
        bedrooms: parseInt(formData.get("bedrooms") as string) || undefined,
        bathrooms: parseFloat(formData.get("bathrooms") as string) || undefined,
        sqft: parseInt(formData.get("sqft") as string) || undefined,
        yearBuilt: parseInt(formData.get("yearBuilt") as string) || undefined,
        notes: (formData.get("notes") as string) || undefined,
      });
      setExternal((prev) => [
        {
          ...result,
          purchaseDate: result.purchaseDate?.toISOString() ?? null,
          createdAt: result.createdAt.toISOString(),
        } as ExternalProp,
        ...prev,
      ]);
      setShowAddForm(false);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    setLoading(true);
    try {
      await deleteExternalProperty(id);
      setExternal((prev) => prev.filter((p) => p.id !== id));
    } finally {
      setLoading(false);
    }
  }

  async function handleImportCSV() {
    if (!csvText.trim()) return;
    setLoading(true);
    try {
      const result = await importPropertiesFromCSV(userId, csvText);
      setImportResult(result);
      if (result.imported > 0) {
        const updated = await (await import("@/lib/actions/portfolio")).getExternalProperties(userId);
        setExternal(
          updated.map((p) => ({
            ...p,
            purchaseDate: p.purchaseDate?.toISOString() ?? null,
            createdAt: p.createdAt.toISOString(),
          })) as ExternalProp[]
        );
      }
    } finally {
      setLoading(false);
    }
  }

  const tabs = [
    { key: "all", label: "All Properties", count: keyloomProperties.length + external.length },
    { key: "keyloom", label: "Keyloom", count: keyloomProperties.length },
    { key: "external", label: "External", count: external.length },
  ] as const;

  return (
    <div>
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My Portfolio</h1>
          <p className="text-muted-foreground">Track all your properties — Keyloom and external holdings</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => { setShowImport(!showImport); setShowAddForm(false); }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-primary/20 bg-white px-4 py-2.5 text-sm font-medium text-primary hover:bg-primary/5"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
            Import CSV
          </button>
          <button
            onClick={() => { setShowAddForm(!showAddForm); setShowImport(false); }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Add Property
          </button>
        </div>
      </div>

      {/* Combined Stats */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-2xl border border-primary/10 bg-white p-5">
          <p className="text-sm text-muted-foreground">Total Portfolio Value</p>
          <p className="mt-1 text-2xl font-bold text-primary">{formatCurrency(combinedValue)}</p>
          {totalExternalValue > 0 && (
            <p className="mt-1 text-xs text-muted-foreground">
              {formatCurrency(stats.totalPropertyValue)} Keyloom + {formatCurrency(totalExternalValue)} External
            </p>
          )}
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-5">
          <p className="text-sm text-muted-foreground">Total Equity</p>
          <p className="mt-1 text-2xl font-bold text-primary">{formatCurrency(combinedEquity)}</p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-5">
          <p className="text-sm text-muted-foreground">Monthly Obligations</p>
          <p className="mt-1 text-2xl font-bold">{formatCurrency(combinedObligations)}</p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-5">
          <p className="text-sm text-muted-foreground">Rental Income</p>
          <p className="mt-1 text-2xl font-bold text-green-600">{formatCurrency(totalExternalRent)}/mo</p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-5">
          <p className="text-sm text-muted-foreground">Properties</p>
          <p className="mt-1 text-2xl font-bold">{keyloomProperties.length + external.length}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            {keyloomProperties.length} Keyloom · {external.length} External
          </p>
        </div>
      </div>

      {/* CSV Import Panel */}
      {showImport && (
        <div className="mb-6 rounded-2xl border border-primary/10 bg-white p-6">
          <h3 className="text-lg font-semibold mb-4">Import Properties from CSV</h3>
          <p className="text-sm text-muted-foreground mb-3">
            Paste your CSV data below. Required columns: <span className="font-medium">title</span> (or address), <span className="font-medium">purchasePrice</span>.
            Optional: address, city, state, zip, currentValue, monthlyMortgage, monthlyRent, bedrooms, bathrooms, sqft, yearBuilt, propertyType.
          </p>
          <textarea
            value={csvText}
            onChange={(e) => setCsvText(e.target.value)}
            placeholder={`title,address,city,state,zip,purchasePrice,currentValue,monthlyMortgage,monthlyRent\nMy Rental House,123 Main St,Austin,TX,78701,250000,310000,1200,1800`}
            className="w-full rounded-lg border border-primary/20 p-3 text-sm font-mono min-h-[120px] focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          <div className="mt-3 flex items-center gap-3">
            <button
              onClick={handleImportCSV}
              disabled={loading || !csvText.trim()}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              {loading ? "Importing..." : "Import"}
            </button>
            <button onClick={() => { setShowImport(false); setCsvText(""); setImportResult(null); }} className="text-sm text-muted-foreground hover:text-foreground">
              Cancel
            </button>
            {importResult && (
              <span className={`text-sm ${importResult.errors.length > 0 ? "text-amber-600" : "text-green-600"}`}>
                {importResult.imported} imported{importResult.errors.length > 0 && `, ${importResult.errors.length} errors`}
              </span>
            )}
          </div>
          {importResult?.errors && importResult.errors.length > 0 && (
            <div className="mt-2 text-xs text-red-600 space-y-0.5">
              {importResult.errors.map((e, i) => <p key={i}>{e}</p>)}
            </div>
          )}
        </div>
      )}

      {/* Add Form */}
      {showAddForm && (
        <div className="mb-6 rounded-2xl border border-primary/10 bg-white p-6">
          <h3 className="text-lg font-semibold mb-4">Add External Property</h3>
          <form action={handleAdd} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium">Property Name *</label>
                <input name="title" required className="mt-1 w-full rounded-lg border border-primary/20 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="My Rental Property" />
              </div>
              <div>
                <label className="text-sm font-medium">Property Type</label>
                <select name="propertyType" defaultValue="SINGLE_FAMILY" className="mt-1 w-full rounded-lg border border-primary/20 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
                  {propertyTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="text-sm font-medium">Address *</label>
                <input name="address" required className="mt-1 w-full rounded-lg border border-primary/20 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
              </div>
              <div>
                <label className="text-sm font-medium">City *</label>
                <input name="city" required className="mt-1 w-full rounded-lg border border-primary/20 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
              </div>
              <div>
                <label className="text-sm font-medium">State *</label>
                <input name="state" required className="mt-1 w-full rounded-lg border border-primary/20 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
              </div>
              <div>
                <label className="text-sm font-medium">ZIP *</label>
                <input name="zip" required className="mt-1 w-full rounded-lg border border-primary/20 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="text-sm font-medium">Purchase Price *</label>
                <input name="purchasePrice" type="number" required step="0.01" className="mt-1 w-full rounded-lg border border-primary/20 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
              </div>
              <div>
                <label className="text-sm font-medium">Current Value *</label>
                <input name="currentValue" type="number" required step="0.01" className="mt-1 w-full rounded-lg border border-primary/20 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
              </div>
              <div>
                <label className="text-sm font-medium">Monthly Mortgage</label>
                <input name="monthlyMortgage" type="number" step="0.01" className="mt-1 w-full rounded-lg border border-primary/20 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
              </div>
              <div>
                <label className="text-sm font-medium">Monthly Rent</label>
                <input name="monthlyRent" type="number" step="0.01" className="mt-1 w-full rounded-lg border border-primary/20 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <div>
                <label className="text-sm font-medium">Bedrooms</label>
                <input name="bedrooms" type="number" className="mt-1 w-full rounded-lg border border-primary/20 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
              </div>
              <div>
                <label className="text-sm font-medium">Bathrooms</label>
                <input name="bathrooms" type="number" step="0.5" className="mt-1 w-full rounded-lg border border-primary/20 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
              </div>
              <div>
                <label className="text-sm font-medium">Sqft</label>
                <input name="sqft" type="number" className="mt-1 w-full rounded-lg border border-primary/20 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
              </div>
              <div>
                <label className="text-sm font-medium">Year Built</label>
                <input name="yearBuilt" type="number" className="mt-1 w-full rounded-lg border border-primary/20 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
              </div>
              <div>
                <label className="text-sm font-medium">Status</label>
                <select name="status" defaultValue="OWNED" className="mt-1 w-full rounded-lg border border-primary/20 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
                  {statusOptions.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium">Purchase Date</label>
                <input name="purchaseDate" type="date" className="mt-1 w-full rounded-lg border border-primary/20 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
              </div>
              <div>
                <label className="text-sm font-medium">Notes</label>
                <input name="notes" className="mt-1 w-full rounded-lg border border-primary/20 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="Additional notes..." />
              </div>
            </div>
            <div className="flex gap-2">
              <button type="submit" disabled={loading} className="rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50">
                {loading ? "Adding..." : "Add Property"}
              </button>
              <button type="button" onClick={() => setShowAddForm(false)} className="rounded-lg border border-primary/20 px-4 py-2.5 text-sm font-medium hover:bg-primary/5">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tabs */}
      <div className="mb-4 flex gap-1 rounded-xl bg-muted/50 p-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium transition ${
              tab === t.key ? "bg-white text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t.label} ({t.count})
          </button>
        ))}
      </div>

      {/* Property List */}
      <div className="space-y-4">
        {/* Keyloom Properties */}
        {(tab === "all" || tab === "keyloom") &&
          keyloomProperties.map((p) => (
            <div key={p.agreementId} className="rounded-2xl border border-primary/10 bg-white p-6">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-semibold">{p.property.title}</h3>
                    <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                      Keyloom
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {p.property.address}, {p.property.city}, {p.property.state} {p.property.zip}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">Seller: {p.seller.name}</p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-primary">{p.completionPercent}%</span>
                  <p className="text-xs text-muted-foreground">complete</p>
                </div>
              </div>

              <div className="mt-4 h-3 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${p.completionPercent}%` }} />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-5">
                <div>
                  <p className="text-xs text-muted-foreground">Purchase Price</p>
                  <p className="font-medium">{formatCurrency(p.totalPrice)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Down Payment</p>
                  <p className="font-medium">{formatCurrency(p.downPayment)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Total Paid</p>
                  <p className="font-medium text-primary">{formatCurrency(p.totalPaid)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Remaining</p>
                  <p className="font-medium">{formatCurrency(p.remaining)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Monthly</p>
                  <p className="font-medium">{formatCurrency(p.monthlyPayment)}</p>
                </div>
              </div>

              {p.property.estimatedRent && (
                <div className="mt-4 rounded-lg bg-muted/50 p-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Est. Rental Income</span>
                    <span className="font-medium">{formatCurrency(p.property.estimatedRent)}/mo</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Net Cash Flow</span>
                    <span className={`font-medium ${p.property.estimatedRent - p.monthlyPayment >= 0 ? "text-green-600" : "text-red-600"}`}>
                      {formatCurrency(p.property.estimatedRent - p.monthlyPayment)}/mo
                    </span>
                  </div>
                </div>
              )}
            </div>
          ))}

        {/* External Properties */}
        {(tab === "all" || tab === "external") &&
          external.map((p) => {
            const appreciation = p.currentValue - p.purchasePrice;
            const appreciationPct = p.purchasePrice > 0 ? ((appreciation / p.purchasePrice) * 100).toFixed(1) : "0";
            const cashFlow = (p.monthlyRent || 0) - (p.monthlyMortgage || 0);

            return (
              <div key={p.id} className="rounded-2xl border border-primary/10 bg-white p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold">{p.title}</h3>
                      <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700">
                        External
                      </span>
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[p.status] || "bg-gray-100 text-gray-600"}`}>
                        {statusOptions.find((s) => s.value === p.status)?.label || p.status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {p.address}, {p.city}, {p.state} {p.zip}
                    </p>
                    {p.purchaseDate && (
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Purchased: {new Date(p.purchaseDate).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="text-right">
                      <span className="text-2xl font-bold">{formatCurrency(p.currentValue)}</span>
                      <p className={`text-xs font-medium ${appreciation >= 0 ? "text-green-600" : "text-red-600"}`}>
                        {appreciation >= 0 ? "+" : ""}{appreciationPct}%
                      </p>
                    </div>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="rounded-lg p-1.5 text-muted-foreground hover:bg-red-50 hover:text-red-600"
                      title="Remove"
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-5">
                  <div>
                    <p className="text-xs text-muted-foreground">Purchase Price</p>
                    <p className="font-medium">{formatCurrency(p.purchasePrice)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Current Value</p>
                    <p className="font-medium">{formatCurrency(p.currentValue)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Monthly Mortgage</p>
                    <p className="font-medium">{p.monthlyMortgage ? formatCurrency(p.monthlyMortgage) : "—"}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Monthly Rent</p>
                    <p className="font-medium">{p.monthlyRent ? formatCurrency(p.monthlyRent) : "—"}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Type</p>
                    <p className="font-medium">{propertyTypes.find((t) => t.value === p.propertyType)?.label || p.propertyType.replace("_", " ")}</p>
                  </div>
                </div>

                {(p.monthlyRent || p.monthlyMortgage) && (
                  <div className="mt-4 rounded-lg bg-muted/50 p-3">
                    {p.monthlyRent && p.monthlyMortgage ? (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Net Cash Flow</span>
                        <span className={`font-medium ${cashFlow >= 0 ? "text-green-600" : "text-red-600"}`}>
                          {formatCurrency(cashFlow)}/mo
                        </span>
                      </div>
                    ) : p.monthlyRent ? (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Rental Income</span>
                        <span className="font-medium text-green-600">{formatCurrency(p.monthlyRent)}/mo</span>
                      </div>
                    ) : null}
                  </div>
                )}

                {p.bedrooms && (
                  <div className="mt-3 flex gap-4 text-sm text-muted-foreground">
                    <span>{p.bedrooms} bed</span>
                    {p.bathrooms && <span>{p.bathrooms} bath</span>}
                    {p.sqft && <span>{p.sqft.toLocaleString()} sqft</span>}
                    {p.yearBuilt && <span>Built {p.yearBuilt}</span>}
                  </div>
                )}

                {p.notes && (
                  <p className="mt-3 text-sm text-muted-foreground italic">{p.notes}</p>
                )}
              </div>
            );
          })}
      </div>

      {keyloomProperties.length + external.length === 0 && (
        <div className="rounded-xl border bg-card p-12 text-center">
          <p className="text-lg font-medium">No properties in portfolio</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Add external properties or browse Keyloom listings to get started
          </p>
          <div className="mt-4 flex justify-center gap-3">
            <button
              onClick={() => setShowAddForm(true)}
              className="inline-flex rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Add External Property
            </button>
            <a
              href="/dashboard/buyer/discover"
              className="inline-flex rounded-lg border border-primary/20 px-4 py-2.5 text-sm font-medium text-primary hover:bg-primary/5"
            >
              Browse Keyloom
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
