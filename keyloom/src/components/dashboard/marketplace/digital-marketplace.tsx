"use client";

import { useState } from "react";
import {
  getMarketplaceListings,
  getMarketplaceListing,
  createMarketplaceListing,
  updateMarketplaceListingStatus,
  createMarketplaceOffer,
  updateMarketplaceOfferStatus,
} from "@/lib/actions/marketplace";

type ListingSummary = {
  id: string;
  title: string;
  description: string;
  listingType: string;
  askingPrice: number;
  monthlyIncome: number;
  remainingTermMonths: number;
  yieldPercent: number;
  propertyAddress: string;
  propertyCity: string;
  propertyState: string;
  propertyType: string;
  originalPrice: number | null;
  outstandingBalance: number | null;
  paymentHistory: string | null;
  status: string;
  views: number;
  featuredUntil: string | null;
  createdAt: string;
  seller: { id: string; name: string | null; image: string | null; role: string };
  _count: { offers: number };
};

type ListingOffer = {
  id: string;
  offerPrice: number;
  message: string | null;
  status: string;
  createdAt: string;
  buyer: { id: string; name: string | null; image: string | null };
};

type ListingDetail = ListingSummary & {
  seller: { id: string; name: string | null; image: string | null; role: string; identityVerified: string };
  offers: ListingOffer[];
};

type MyListing = {
  id: string;
  title: string;
  listingType: string;
  askingPrice: number;
  monthlyIncome: number;
  yieldPercent: number;
  status: string;
  views: number;
  createdAt: string;
  _count: { offers: number };
  offers: { id: string }[];
};

type MyOffer = {
  id: string;
  offerPrice: number;
  message: string | null;
  status: string;
  createdAt: string;
  listing: {
    id: string;
    title: string;
    askingPrice: number;
    monthlyIncome: number;
    status: string;
    seller: { id: string; name: string | null };
  };
};

type Props = {
  userId: string;
  userRole: string;
  listings: ListingSummary[];
  myListings: MyListing[];
  myOffers: MyOffer[];
};

const listingTypes = [
  { value: "ALL", label: "All Types" },
  { value: "NOTE_SALE", label: "Note Sale" },
  { value: "INCOME_STREAM", label: "Income Stream" },
  { value: "PARTIAL_NOTE", label: "Partial Note" },
];

const typeLabels: Record<string, string> = {
  NOTE_SALE: "Note Sale",
  INCOME_STREAM: "Income Stream",
  PARTIAL_NOTE: "Partial Note",
};

const typeColors: Record<string, string> = {
  NOTE_SALE: "bg-blue-100 text-blue-700",
  INCOME_STREAM: "bg-emerald-100 text-emerald-700",
  PARTIAL_NOTE: "bg-purple-100 text-purple-700",
};

const statusColors: Record<string, string> = {
  ACTIVE: "bg-green-100 text-green-700",
  PENDING: "bg-yellow-100 text-yellow-700",
  SOLD: "bg-gray-100 text-gray-600",
  CANCELLED: "bg-red-100 text-red-700",
};

const offerStatusColors: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-700",
  ACCEPTED: "bg-green-100 text-green-700",
  REJECTED: "bg-red-100 text-red-700",
  WITHDRAWN: "bg-gray-100 text-gray-600",
};

const propertyTypes: Record<string, string> = {
  SINGLE_FAMILY: "Single Family",
  MULTI_FAMILY: "Multi-Family",
  CONDO: "Condo",
  TOWNHOUSE: "Townhouse",
  COMMERCIAL: "Commercial",
  LAND: "Land",
};

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
}

function formatDate(s: string) {
  return new Date(s).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function DigitalMarketplace({ userId, userRole, listings, myListings, myOffers }: Props) {
  const [tab, setTab] = useState<"browse" | "my_listings" | "my_offers" | "create">("browse");
  const [allListings, setAllListings] = useState(listings);
  const [filterType, setFilterType] = useState("ALL");
  const [search, setSearch] = useState("");
  const [selectedListing, setSelectedListing] = useState<ListingDetail | null>(null);
  const [loading, setLoading] = useState(false);

  // Create form
  const [form, setForm] = useState({
    title: "",
    description: "",
    listingType: "NOTE_SALE",
    askingPrice: "",
    monthlyIncome: "",
    remainingTermMonths: "",
    yieldPercent: "",
    propertyAddress: "",
    propertyCity: "",
    propertyState: "",
    propertyType: "SINGLE_FAMILY",
    originalPrice: "",
    outstandingBalance: "",
    paymentHistory: "36 months on-time",
  });

  // Offer form
  const [offerPrice, setOfferPrice] = useState("");
  const [offerMessage, setOfferMessage] = useState("");

  const filteredListings = allListings.filter((l) => {
    if (filterType !== "ALL" && l.listingType !== filterType) return false;
    if (search) {
      const s = search.toLowerCase();
      return (
        l.title.toLowerCase().includes(s) ||
        l.propertyCity.toLowerCase().includes(s) ||
        l.propertyState.toLowerCase().includes(s) ||
        l.description.toLowerCase().includes(s)
      );
    }
    return true;
  });

  async function handleViewListing(id: string) {
    setLoading(true);
    const detail = await getMarketplaceListing(id);
    if (detail) {
      setSelectedListing({
        ...detail,
        featuredUntil: detail.featuredUntil?.toISOString() ?? null,
        createdAt: detail.createdAt.toISOString(),
        offers: detail.offers.map((o) => ({
          ...o,
          createdAt: o.createdAt.toISOString(),
        })),
      } as ListingDetail);
    }
    setLoading(false);
  }

  async function handleCreateListing() {
    if (!form.title || !form.askingPrice || !form.monthlyIncome || !form.propertyAddress) return;
    setLoading(true);
    await createMarketplaceListing({
      sellerId: userId,
      title: form.title,
      description: form.description,
      listingType: form.listingType,
      askingPrice: parseFloat(form.askingPrice),
      monthlyIncome: parseFloat(form.monthlyIncome),
      remainingTermMonths: parseInt(form.remainingTermMonths) || 120,
      yieldPercent: parseFloat(form.yieldPercent) || 0,
      propertyAddress: form.propertyAddress,
      propertyCity: form.propertyCity,
      propertyState: form.propertyState,
      propertyType: form.propertyType,
      originalPrice: form.originalPrice ? parseFloat(form.originalPrice) : undefined,
      outstandingBalance: form.outstandingBalance ? parseFloat(form.outstandingBalance) : undefined,
      paymentHistory: form.paymentHistory || undefined,
    });
    const updated = await getMarketplaceListings();
    setAllListings(updated.map((l) => ({
      ...l,
      featuredUntil: l.featuredUntil?.toISOString() ?? null,
      createdAt: l.createdAt.toISOString(),
    })) as ListingSummary[]);
    setForm({
      title: "", description: "", listingType: "NOTE_SALE", askingPrice: "", monthlyIncome: "",
      remainingTermMonths: "", yieldPercent: "", propertyAddress: "", propertyCity: "", propertyState: "",
      propertyType: "SINGLE_FAMILY", originalPrice: "", outstandingBalance: "", paymentHistory: "36 months on-time",
    });
    setTab("browse");
    setLoading(false);
  }

  async function handleMakeOffer() {
    if (!selectedListing || !offerPrice) return;
    setLoading(true);
    await createMarketplaceOffer({
      listingId: selectedListing.id,
      buyerId: userId,
      offerPrice: parseFloat(offerPrice),
      message: offerMessage || undefined,
    });
    setOfferPrice("");
    setOfferMessage("");
    await handleViewListing(selectedListing.id);
    setLoading(false);
  }

  async function handleOfferAction(offerId: string, status: "ACCEPTED" | "REJECTED") {
    setLoading(true);
    await updateMarketplaceOfferStatus(offerId, status);
    if (selectedListing) await handleViewListing(selectedListing.id);
    setLoading(false);
  }

  async function handleCancelListing(id: string) {
    setLoading(true);
    await updateMarketplaceListingStatus(id, "CANCELLED");
    const updated = await getMarketplaceListings();
    setAllListings(updated.map((l) => ({
      ...l,
      featuredUntil: l.featuredUntil?.toISOString() ?? null,
      createdAt: l.createdAt.toISOString(),
    })) as ListingSummary[]);
    setLoading(false);
  }

  // Stats
  const activeListings = allListings.length;
  const avgYield = allListings.length > 0
    ? (allListings.reduce((s, l) => s + l.yieldPercent, 0) / allListings.length).toFixed(1)
    : "0";
  const totalVolume = allListings.reduce((s, l) => s + l.askingPrice, 0);

  if (selectedListing) {
    const isOwner = selectedListing.seller.id === userId;
    const alreadyOffered = selectedListing.offers.some((o) => o.buyer.id === userId);
    return (
      <div className="space-y-6">
        <button
          onClick={() => setSelectedListing(null)}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back to Marketplace
        </button>

        <div className="rounded-2xl border-2 border-primary/10 bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${typeColors[selectedListing.listingType]}`}>
                  {typeLabels[selectedListing.listingType]}
                </span>
                <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusColors[selectedListing.status]}`}>
                  {selectedListing.status}
                </span>
              </div>
              <h2 className="text-2xl font-bold text-foreground">{selectedListing.title}</h2>
              <p className="text-sm text-muted-foreground mt-1">
                {selectedListing.propertyAddress}, {selectedListing.propertyCity}, {selectedListing.propertyState}
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-primary">{formatCurrency(selectedListing.askingPrice)}</p>
              <p className="text-xs text-muted-foreground">Asking Price</p>
            </div>
          </div>

          <p className="text-sm text-muted-foreground mb-6">{selectedListing.description}</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="rounded-xl bg-emerald-50 p-4 text-center">
              <p className="text-lg font-bold text-emerald-700">{formatCurrency(selectedListing.monthlyIncome)}</p>
              <p className="text-xs text-emerald-600">Monthly Income</p>
            </div>
            <div className="rounded-xl bg-blue-50 p-4 text-center">
              <p className="text-lg font-bold text-blue-700">{selectedListing.yieldPercent.toFixed(1)}%</p>
              <p className="text-xs text-blue-600">Annual Yield</p>
            </div>
            <div className="rounded-xl bg-purple-50 p-4 text-center">
              <p className="text-lg font-bold text-purple-700">{Math.floor(selectedListing.remainingTermMonths / 12)}y {selectedListing.remainingTermMonths % 12}m</p>
              <p className="text-xs text-purple-600">Remaining Term</p>
            </div>
            <div className="rounded-xl bg-amber-50 p-4 text-center">
              <p className="text-lg font-bold text-amber-700">{propertyTypes[selectedListing.propertyType]}</p>
              <p className="text-xs text-amber-600">Property Type</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
            {selectedListing.originalPrice && (
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-muted-foreground">Original Price</span>
                <span className="font-medium">{formatCurrency(selectedListing.originalPrice)}</span>
              </div>
            )}
            {selectedListing.outstandingBalance && (
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-muted-foreground">Outstanding Balance</span>
                <span className="font-medium">{formatCurrency(selectedListing.outstandingBalance)}</span>
              </div>
            )}
            {selectedListing.paymentHistory && (
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-muted-foreground">Payment History</span>
                <span className="font-medium">{selectedListing.paymentHistory}</span>
              </div>
            )}
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-muted-foreground">Seller</span>
              <span className="font-medium">{selectedListing.seller.name}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-muted-foreground">Verification</span>
              <span className={`font-medium ${selectedListing.seller.identityVerified === "VERIFIED" ? "text-green-600" : "text-yellow-600"}`}>
                {selectedListing.seller.identityVerified === "VERIFIED" ? "Verified" : "Pending"}
              </span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-muted-foreground">Views</span>
              <span className="font-medium">{selectedListing.views}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-muted-foreground">Listed</span>
              <span className="font-medium">{formatDate(selectedListing.createdAt)}</span>
            </div>
          </div>

          {/* Make offer (buyer, not owner, listing active) */}
          {!isOwner && selectedListing.status === "ACTIVE" && !alreadyOffered && (
            <div className="rounded-xl border-2 border-primary/10 bg-gradient-to-r from-primary/5 to-emerald-50/50 p-4">
              <h3 className="text-sm font-semibold mb-3">Make an Offer</h3>
              <div className="flex gap-3">
                <input
                  type="number"
                  placeholder="Your offer price"
                  value={offerPrice}
                  onChange={(e) => setOfferPrice(e.target.value)}
                  className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                />
                <input
                  type="text"
                  placeholder="Message (optional)"
                  value={offerMessage}
                  onChange={(e) => setOfferMessage(e.target.value)}
                  className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
                />
                <button
                  onClick={handleMakeOffer}
                  disabled={loading || !offerPrice}
                  className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90 disabled:opacity-50"
                >
                  Submit Offer
                </button>
              </div>
            </div>
          )}

          {alreadyOffered && !isOwner && (
            <div className="rounded-xl bg-blue-50 p-3 text-center text-sm text-blue-700 font-medium">
              You have already submitted an offer on this listing
            </div>
          )}

          {/* Offers section (owner view) */}
          {isOwner && selectedListing.offers.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold mb-3">Offers Received ({selectedListing.offers.length})</h3>
              <div className="space-y-3">
                {selectedListing.offers.map((offer) => (
                  <div key={offer.id} className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50 p-4">
                    <div>
                      <p className="text-sm font-medium">{offer.buyer.name || "Anonymous"}</p>
                      <p className="text-lg font-bold text-primary">{formatCurrency(offer.offerPrice)}</p>
                      {offer.message && <p className="text-xs text-muted-foreground mt-1">{offer.message}</p>}
                      <p className="text-xs text-muted-foreground">{formatDate(offer.createdAt)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {offer.status === "PENDING" ? (
                        <>
                          <button
                            onClick={() => handleOfferAction(offer.id, "ACCEPTED")}
                            disabled={loading}
                            className="rounded-lg bg-green-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-green-700"
                          >
                            Accept
                          </button>
                          <button
                            onClick={() => handleOfferAction(offer.id, "REJECTED")}
                            disabled={loading}
                            className="rounded-lg bg-red-100 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-200"
                          >
                            Reject
                          </button>
                        </>
                      ) : (
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${offerStatusColors[offer.status]}`}>
                          {offer.status}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Digital Marketplace</h1>
          <p className="text-sm text-muted-foreground">Buy and sell seller-financed notes & income streams</p>
        </div>
        <button
          onClick={() => setTab("create")}
          className="rounded-xl bg-gradient-to-r from-primary to-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 transition-all"
        >
          + New Listing
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-2xl border-2 border-primary/10 bg-white p-4 shadow-sm">
          <p className="text-2xl font-bold text-foreground">{activeListings}</p>
          <p className="text-xs text-muted-foreground">Active Listings</p>
        </div>
        <div className="rounded-2xl border-2 border-primary/10 bg-white p-4 shadow-sm">
          <p className="text-2xl font-bold text-emerald-600">{avgYield}%</p>
          <p className="text-xs text-muted-foreground">Avg. Yield</p>
        </div>
        <div className="rounded-2xl border-2 border-primary/10 bg-white p-4 shadow-sm">
          <p className="text-2xl font-bold text-primary">{formatCurrency(totalVolume)}</p>
          <p className="text-xs text-muted-foreground">Total Volume</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 rounded-xl bg-gray-100 p-1">
        {(["browse", "my_listings", "my_offers", "create"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
              tab === t
                ? "bg-white text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t === "browse" ? "Browse" : t === "my_listings" ? "My Listings" : t === "my_offers" ? "My Offers" : "Create Listing"}
          </button>
        ))}
      </div>

      {/* Browse tab */}
      {tab === "browse" && (
        <div className="space-y-4">
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Search listings..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 rounded-xl border-2 border-gray-200 px-4 py-2.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
            />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="rounded-xl border-2 border-gray-200 px-3 py-2.5 text-sm focus:border-primary"
            >
              {listingTypes.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>

          {filteredListings.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-gray-200 p-12 text-center">
              <p className="text-sm text-muted-foreground">No listings found</p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {filteredListings.map((listing) => (
                <button
                  key={listing.id}
                  onClick={() => handleViewListing(listing.id)}
                  className="rounded-2xl border-2 border-primary/10 bg-white p-5 shadow-sm text-left hover:shadow-md hover:border-primary/20 transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${typeColors[listing.listingType]}`}>
                      {typeLabels[listing.listingType]}
                    </span>
                    {listing.featuredUntil && new Date(listing.featuredUntil) > new Date() && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700">
                        Featured
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-1">{listing.title}</h3>
                  <p className="text-xs text-muted-foreground mb-3">
                    {listing.propertyCity}, {listing.propertyState} &middot; {propertyTypes[listing.propertyType]}
                  </p>
                  <div className="grid grid-cols-3 gap-2 mb-3">
                    <div>
                      <p className="text-sm font-bold text-primary">{formatCurrency(listing.askingPrice)}</p>
                      <p className="text-[10px] text-muted-foreground">Price</p>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-emerald-600">{formatCurrency(listing.monthlyIncome)}/mo</p>
                      <p className="text-[10px] text-muted-foreground">Income</p>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-blue-600">{listing.yieldPercent.toFixed(1)}%</p>
                      <p className="text-[10px] text-muted-foreground">Yield</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{listing.seller.name}</span>
                    <span>{listing.views} views &middot; {listing._count.offers} offers</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* My Listings tab */}
      {tab === "my_listings" && (
        <div className="space-y-3">
          {myListings.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-gray-200 p-12 text-center">
              <p className="text-sm text-muted-foreground">You haven&apos;t created any listings yet</p>
              <button
                onClick={() => setTab("create")}
                className="mt-3 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90"
              >
                Create Your First Listing
              </button>
            </div>
          ) : (
            myListings.map((listing) => (
              <div key={listing.id} className="flex items-center justify-between rounded-2xl border-2 border-primary/10 bg-white p-4 shadow-sm">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${typeColors[listing.listingType]}`}>
                      {typeLabels[listing.listingType]}
                    </span>
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${statusColors[listing.status]}`}>
                      {listing.status}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold">{listing.title}</h3>
                  <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                    <span>{formatCurrency(listing.askingPrice)}</span>
                    <span>{formatCurrency(listing.monthlyIncome)}/mo</span>
                    <span>{listing.yieldPercent.toFixed(1)}% yield</span>
                    <span>{listing.views} views</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {listing.offers.length > 0 && (
                    <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-700">
                      {listing.offers.length} pending
                    </span>
                  )}
                  <button
                    onClick={() => handleViewListing(listing.id)}
                    className="rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20"
                  >
                    View
                  </button>
                  {listing.status === "ACTIVE" && (
                    <button
                      onClick={() => handleCancelListing(listing.id)}
                      disabled={loading}
                      className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-100"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* My Offers tab */}
      {tab === "my_offers" && (
        <div className="space-y-3">
          {myOffers.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-gray-200 p-12 text-center">
              <p className="text-sm text-muted-foreground">You haven&apos;t made any offers yet</p>
              <button
                onClick={() => setTab("browse")}
                className="mt-3 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90"
              >
                Browse Listings
              </button>
            </div>
          ) : (
            myOffers.map((offer) => (
              <div key={offer.id} className="flex items-center justify-between rounded-2xl border-2 border-primary/10 bg-white p-4 shadow-sm">
                <div className="flex-1">
                  <h3 className="text-sm font-semibold">{offer.listing.title}</h3>
                  <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                    <span>Asking: {formatCurrency(offer.listing.askingPrice)}</span>
                    <span>Your offer: <strong className="text-foreground">{formatCurrency(offer.offerPrice)}</strong></span>
                    <span>Seller: {offer.listing.seller.name}</span>
                  </div>
                  {offer.message && <p className="text-xs text-muted-foreground mt-1 italic">&ldquo;{offer.message}&rdquo;</p>}
                </div>
                <div className="flex items-center gap-2">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${offerStatusColors[offer.status]}`}>
                    {offer.status}
                  </span>
                  <span className="text-xs text-muted-foreground">{formatDate(offer.createdAt)}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Create Listing tab */}
      {tab === "create" && (
        <div className="rounded-2xl border-2 border-primary/10 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold mb-4">Create New Listing</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1">Title</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g., 8% Yield Seller-Financed Note — Dallas, TX"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1">Description</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={3}
                placeholder="Describe the note, payment history, property condition..."
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Listing Type</label>
              <select
                value={form.listingType}
                onChange={(e) => setForm({ ...form, listingType: e.target.value })}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary"
              >
                <option value="NOTE_SALE">Note Sale</option>
                <option value="INCOME_STREAM">Income Stream</option>
                <option value="PARTIAL_NOTE">Partial Note</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Property Type</label>
              <select
                value={form.propertyType}
                onChange={(e) => setForm({ ...form, propertyType: e.target.value })}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary"
              >
                {Object.entries(propertyTypes).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Asking Price ($)</label>
              <input
                type="number"
                value={form.askingPrice}
                onChange={(e) => setForm({ ...form, askingPrice: e.target.value })}
                placeholder="150000"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Monthly Income ($)</label>
              <input
                type="number"
                value={form.monthlyIncome}
                onChange={(e) => setForm({ ...form, monthlyIncome: e.target.value })}
                placeholder="1200"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Remaining Term (months)</label>
              <input
                type="number"
                value={form.remainingTermMonths}
                onChange={(e) => setForm({ ...form, remainingTermMonths: e.target.value })}
                placeholder="120"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Annual Yield (%)</label>
              <input
                type="number"
                step="0.1"
                value={form.yieldPercent}
                onChange={(e) => setForm({ ...form, yieldPercent: e.target.value })}
                placeholder="8.5"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Property Address</label>
              <input
                type="text"
                value={form.propertyAddress}
                onChange={(e) => setForm({ ...form, propertyAddress: e.target.value })}
                placeholder="123 Main St"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">City</label>
              <input
                type="text"
                value={form.propertyCity}
                onChange={(e) => setForm({ ...form, propertyCity: e.target.value })}
                placeholder="Dallas"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">State</label>
              <input
                type="text"
                value={form.propertyState}
                onChange={(e) => setForm({ ...form, propertyState: e.target.value })}
                placeholder="TX"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Original Price ($)</label>
              <input
                type="number"
                value={form.originalPrice}
                onChange={(e) => setForm({ ...form, originalPrice: e.target.value })}
                placeholder="200000"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Outstanding Balance ($)</label>
              <input
                type="number"
                value={form.outstandingBalance}
                onChange={(e) => setForm({ ...form, outstandingBalance: e.target.value })}
                placeholder="140000"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Payment History</label>
              <input
                type="text"
                value={form.paymentHistory}
                onChange={(e) => setForm({ ...form, paymentHistory: e.target.value })}
                placeholder="36 months on-time"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <button
              onClick={() => setTab("browse")}
              className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={handleCreateListing}
              disabled={loading || !form.title || !form.askingPrice || !form.monthlyIncome || !form.propertyAddress}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90 disabled:opacity-50"
            >
              {loading ? "Creating..." : "Create Listing"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
