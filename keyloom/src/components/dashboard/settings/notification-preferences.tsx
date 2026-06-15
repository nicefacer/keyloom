"use client";

import { useState, useEffect } from "react";

const NOTIFICATION_LABELS: Record<string, { label: string; description: string }> = {
  PAYMENT_RECEIVED: { label: "Payment Received", description: "When a payment is received from a buyer" },
  PAYMENT_DUE: { label: "Payment Due", description: "Reminders for upcoming payment due dates" },
  PAYMENT_LATE: { label: "Payment Late", description: "Alerts when a payment is overdue" },
  OFFER_RECEIVED: { label: "Offer Received", description: "When a buyer submits an offer on your property" },
  OFFER_ACCEPTED: { label: "Offer Accepted", description: "When your offer is accepted by a seller" },
  OFFER_REJECTED: { label: "Offer Rejected", description: "When your offer is declined" },
  AGREEMENT_CREATED: { label: "Agreement Created", description: "When a new agreement is drafted" },
  AGREEMENT_SIGNED: { label: "Agreement Signed", description: "When an agreement is fully signed" },
  MESSAGE_RECEIVED: { label: "New Message", description: "When you receive a new message" },
  VERIFICATION_COMPLETE: { label: "Verification Complete", description: "When identity or income verification finishes" },
  DEFAULT_NOTICE: { label: "Default Notice", description: "Critical alerts about payment defaults" },
  SYSTEM: { label: "System Updates", description: "Platform announcements and updates" },
};

export function NotificationPreferences() {
  const [prefs, setPrefs] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/user/notification-prefs");
        if (res.ok) {
          const data = await res.json();
          setPrefs(data.prefs);
        }
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  function toggle(key: string) {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
    setSaved(false);
  }

  async function handleSave() {
    setSaving(true);
    try {
      const res = await fetch("/api/user/notification-prefs", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prefs }),
      });
      if (res.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      }
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="rounded-2xl border border-primary/10 bg-white">
        <div className="border-b px-6 py-4">
          <h3 className="font-semibold">Notification Preferences</h3>
        </div>
        <div className="animate-pulse space-y-4 p-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="h-4 w-40 rounded bg-muted" />
              <div className="h-6 w-10 rounded-full bg-muted" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-primary/10 bg-white">
      <div className="border-b px-6 py-4">
        <h3 className="font-semibold">Notification Preferences</h3>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Choose which notifications you want to receive
        </p>
      </div>
      <div className="divide-y">
        {Object.entries(NOTIFICATION_LABELS).map(([key, { label, description }]) => (
          <div
            key={key}
            className="flex items-center justify-between px-6 py-4"
          >
            <div>
              <p className="text-sm font-medium">{label}</p>
              <p className="text-xs text-muted-foreground">{description}</p>
            </div>
            <button
              onClick={() => toggle(key)}
              className={`relative h-6 w-11 rounded-full transition-colors ${
                prefs[key] ? "bg-primary" : "bg-muted"
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                  prefs[key] ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        ))}
      </div>
      <div className="border-t px-6 py-4">
        <div className="flex items-center gap-3">
          <button
            onClick={handleSave}
            disabled={saving}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Preferences"}
          </button>
          {saved && (
            <span className="text-sm text-green-600">Preferences saved!</span>
          )}
        </div>
      </div>
    </div>
  );
}
