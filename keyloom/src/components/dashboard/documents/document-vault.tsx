"use client";

import { useState } from "react";
import { uploadDocument, deleteDocument, renameDocument } from "@/lib/actions/documents";

type DocumentData = {
  id: string;
  type: string;
  name: string;
  url: string;
  fileSize: number | null;
  mimeType: string | null;
  uploadedAt: string;
  property: { title: string; address: string } | null;
};

const typeLabels: Record<string, string> = {
  CONTRACT: "Contracts",
  INSPECTION: "Inspection Reports",
  TITLE: "Title Documents",
  TAX: "Tax Documents",
  DISCLOSURE: "Disclosures",
  INSURANCE: "Insurance",
  OTHER: "Other",
};

const typeIcons: Record<string, string> = {
  CONTRACT: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  INSPECTION: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
  TITLE: "M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z",
  TAX: "M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z",
  DISCLOSURE: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  INSURANCE: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  OTHER: "M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z",
};

const typeColors: Record<string, string> = {
  CONTRACT: "bg-blue-50 text-blue-600",
  INSPECTION: "bg-amber-50 text-amber-600",
  TITLE: "bg-purple-50 text-purple-600",
  TAX: "bg-emerald-50 text-emerald-600",
  DISCLOSURE: "bg-orange-50 text-orange-600",
  INSURANCE: "bg-teal-50 text-teal-600",
  OTHER: "bg-gray-50 text-gray-600",
};

const typeBadges: Record<string, string> = {
  CONTRACT: "bg-blue-50 text-blue-700",
  INSPECTION: "bg-amber-50 text-amber-700",
  TITLE: "bg-purple-50 text-purple-700",
  TAX: "bg-emerald-50 text-emerald-700",
  DISCLOSURE: "bg-orange-50 text-orange-700",
  INSURANCE: "bg-teal-50 text-teal-700",
  OTHER: "bg-gray-50 text-gray-700",
};

function formatFileSize(bytes: number | null) {
  if (!bytes) return "—";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const ALL_TYPES = ["ALL", "CONTRACT", "INSPECTION", "TITLE", "TAX", "DISCLOSURE", "INSURANCE", "OTHER"];

export function DocumentVault({
  userId,
  documents,
  role,
  properties,
}: {
  userId: string;
  documents: DocumentData[];
  role: "buyer" | "seller";
  properties: { id: string; title: string }[];
}) {
  const [activeTab, setActiveTab] = useState("ALL");
  const [search, setSearch] = useState("");
  const [showUpload, setShowUpload] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Upload form state
  const [uploadName, setUploadName] = useState("");
  const [uploadType, setUploadType] = useState("CONTRACT");
  const [uploadProperty, setUploadProperty] = useState("");

  const filtered = documents.filter((doc) => {
    const matchesTab = activeTab === "ALL" || doc.type === activeTab;
    const matchesSearch =
      !search ||
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.property?.title.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const tabCounts = ALL_TYPES.reduce(
    (acc, type) => {
      acc[type] = type === "ALL" ? documents.length : documents.filter((d) => d.type === type).length;
      return acc;
    },
    {} as Record<string, number>
  );

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!uploadName.trim()) return;
    setLoading(true);
    setError("");
    try {
      const result = await uploadDocument({
        userId,
        propertyId: uploadProperty || undefined,
        type: uploadType,
        name: uploadName,
        fileSize: Math.floor(Math.random() * 5000000) + 50000,
        mimeType: "application/pdf",
      });
      if (result.success) {
        setSuccess("Document uploaded successfully!");
        setShowUpload(false);
        setUploadName("");
        setUploadType("CONTRACT");
        setUploadProperty("");
        setTimeout(() => setSuccess(""), 3000);
      }
    } catch {
      setError("Upload failed");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(docId: string) {
    setLoading(true);
    setError("");
    try {
      const result = await deleteDocument(docId, userId);
      if (result.success) {
        setSuccess("Document deleted");
        setTimeout(() => setSuccess(""), 3000);
      } else {
        setError(result.error || "Delete failed");
      }
    } catch {
      setError("Delete failed");
    } finally {
      setLoading(false);
    }
  }

  async function handleRename(docId: string) {
    if (!editName.trim()) return;
    setLoading(true);
    setError("");
    try {
      const result = await renameDocument(docId, userId, editName);
      if (result.success) {
        setEditingId(null);
        setEditName("");
        setSuccess("Document renamed");
        setTimeout(() => setSuccess(""), 3000);
      } else {
        setError(result.error || "Rename failed");
      }
    } catch {
      setError("Rename failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Document Vault</h1>
          <p className="text-muted-foreground">
            {role === "seller"
              ? "Manage property documents, contracts, and disclosures"
              : "Your contracts, inspections, and legal documents"}
          </p>
        </div>
        <button
          onClick={() => setShowUpload(!showUpload)}
          className="btn-primary rounded-xl px-6 py-3 text-sm font-semibold"
        >
          <span className="flex items-center gap-2">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            Upload Document
          </span>
        </button>
      </div>

      {error && (
        <div className="mb-6 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</div>
      )}
      {success && (
        <div className="mb-6 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</div>
      )}

      {/* Upload Modal */}
      {showUpload && (
        <div className="mb-8 rounded-2xl border-2 border-primary/20 bg-white p-6">
          <h2 className="text-lg font-semibold mb-4">Upload New Document</h2>
          <form onSubmit={handleUpload} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium">Document Name</label>
                <input
                  type="text"
                  value={uploadName}
                  onChange={(e) => setUploadName(e.target.value)}
                  required
                  placeholder="e.g. Purchase Agreement - 123 Main St"
                  className="w-full rounded-xl border border-primary/10 px-4 py-3 text-sm outline-none focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Document Type</label>
                <select
                  value={uploadType}
                  onChange={(e) => setUploadType(e.target.value)}
                  className="w-full rounded-xl border border-primary/10 px-4 py-3 text-sm outline-none focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
                >
                  {Object.entries(typeLabels).map(([key, label]) => (
                    <option key={key} value={key}>{label}</option>
                  ))}
                </select>
              </div>
            </div>
            {properties.length > 0 && (
              <div>
                <label className="mb-1.5 block text-sm font-medium">Related Property (optional)</label>
                <select
                  value={uploadProperty}
                  onChange={(e) => setUploadProperty(e.target.value)}
                  className="w-full rounded-xl border border-primary/10 px-4 py-3 text-sm outline-none focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
                >
                  <option value="">None</option>
                  {properties.map((p) => (
                    <option key={p.id} value={p.id}>{p.title}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Mock file drop zone */}
            <div className="rounded-xl border-2 border-dashed border-primary/20 bg-primary/[0.02] p-8 text-center">
              <svg className="mx-auto h-10 w-10 text-muted-foreground mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
              </svg>
              <p className="text-sm font-medium">Drag & drop your file here</p>
              <p className="mt-1 text-xs text-muted-foreground">
                PDF, DOC, DOCX, PNG, JPG up to 10MB
              </p>
              <button type="button" className="mt-3 text-sm font-semibold text-primary hover:text-emerald-700">
                or browse files
              </button>
            </div>

            <div className="flex gap-3 justify-end">
              <button
                type="button"
                onClick={() => setShowUpload(false)}
                className="rounded-xl border border-primary/10 px-5 py-2.5 text-sm text-muted-foreground hover:bg-primary/5"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading || !uploadName.trim()}
                className="btn-primary rounded-xl px-6 py-2.5 text-sm font-semibold disabled:opacity-50"
              >
                {loading ? "Uploading..." : "Upload"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Stats */}
      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-primary/10 bg-white p-5">
          <div className="flex items-center gap-3 mb-1">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50">
              <svg className="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="text-xs text-muted-foreground">Total Documents</p>
          </div>
          <p className="text-2xl font-bold">{documents.length}</p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-5">
          <div className="flex items-center gap-3 mb-1">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50">
              <svg className="h-4 w-4 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <p className="text-xs text-muted-foreground">Contracts</p>
          </div>
          <p className="text-2xl font-bold">{tabCounts["CONTRACT"]}</p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-5">
          <div className="flex items-center gap-3 mb-1">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50">
              <svg className="h-4 w-4 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <p className="text-xs text-muted-foreground">Inspections</p>
          </div>
          <p className="text-2xl font-bold">{tabCounts["INSPECTION"]}</p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-5">
          <div className="flex items-center gap-3 mb-1">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-50">
              <svg className="h-4 w-4 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
              </svg>
            </div>
            <p className="text-xs text-muted-foreground">Total Size</p>
          </div>
          <p className="text-2xl font-bold">
            {formatFileSize(documents.reduce((sum, d) => sum + (d.fileSize || 0), 0))}
          </p>
        </div>
      </div>

      {/* Search + Category Tabs */}
      <div className="mb-6 space-y-4">
        <div className="relative">
          <svg className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search documents by name or property..."
            className="w-full rounded-xl border border-primary/10 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {ALL_TYPES.map((type) => (
            <button
              key={type}
              onClick={() => setActiveTab(type)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                activeTab === type
                  ? "bg-primary text-white shadow-sm"
                  : "bg-primary/5 text-muted-foreground hover:bg-primary/10"
              }`}
            >
              {type === "ALL" ? "All" : typeLabels[type]?.replace(/s$/, "") || type}
              {tabCounts[type] > 0 && (
                <span className={`ml-1.5 ${activeTab === type ? "text-white/80" : "text-muted-foreground/60"}`}>
                  {tabCounts[type]}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Document List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-primary/10 bg-white px-6 py-16 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/5">
            <svg className="h-7 w-7 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="font-medium">
            {search ? "No documents match your search" : "No documents yet"}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {search
              ? "Try a different search term or category"
              : "Upload your first document to get started"}
          </p>
        </div>
      ) : (
        <div className="rounded-2xl border border-primary/10 bg-white">
          <div className="divide-y divide-primary/5">
            {filtered.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between px-6 py-4 hover:bg-primary/[0.02] transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0 flex-1">
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${typeColors[doc.type] || "bg-gray-50 text-gray-600"}`}>
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={typeIcons[doc.type] || typeIcons.OTHER} />
                    </svg>
                  </div>
                  <div className="min-w-0 flex-1">
                    {editingId === doc.id ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="rounded-lg border border-primary/20 px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-primary/20"
                          autoFocus
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleRename(doc.id);
                            if (e.key === "Escape") { setEditingId(null); setEditName(""); }
                          }}
                        />
                        <button onClick={() => handleRename(doc.id)} className="text-xs font-semibold text-primary">Save</button>
                        <button onClick={() => { setEditingId(null); setEditName(""); }} className="text-xs text-muted-foreground">Cancel</button>
                      </div>
                    ) : (
                      <p className="text-sm font-medium truncate">{doc.name}</p>
                    )}
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${typeBadges[doc.type] || "bg-gray-50 text-gray-700"}`}>
                        {typeLabels[doc.type]?.replace(/s$/, "") || doc.type}
                      </span>
                      {doc.property && (
                        <span className="text-xs text-muted-foreground truncate max-w-[200px]">
                          {doc.property.title}
                        </span>
                      )}
                      <span className="text-xs text-muted-foreground">
                        {formatFileSize(doc.fileSize)}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(doc.uploadedAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0 ml-4">
                  <a
                    href={doc.url}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-primary/5 hover:text-primary transition-colors"
                    title="Download"
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </a>
                  <button
                    onClick={() => { setEditingId(doc.id); setEditName(doc.name); }}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-primary/5 hover:text-primary transition-colors"
                    title="Rename"
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleDelete(doc.id)}
                    disabled={loading}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-red-50 hover:text-red-600 transition-colors"
                    title="Delete"
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
