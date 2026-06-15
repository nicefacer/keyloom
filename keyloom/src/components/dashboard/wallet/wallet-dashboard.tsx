"use client";

import { useState } from "react";
import { depositFunds, withdrawFunds } from "@/lib/actions/wallet";

type Transaction = {
  id: string;
  type: string;
  amount: number;
  fee: number;
  status: string;
  description: string | null;
  reference: string | null;
  createdAt: string;
};

type WalletData = {
  id: string;
  balance: number;
  currency: string;
  transactions: Transaction[];
};

const txTypeLabels: Record<string, string> = {
  DEPOSIT: "Deposit",
  WITHDRAWAL: "Withdrawal",
  TRANSFER_IN: "Transfer In",
  TRANSFER_OUT: "Transfer Out",
  PAYMENT_RECEIVED: "Payment Received",
  PAYMENT_SENT: "Payment Sent",
  ESCROW_HOLD: "Escrow Hold",
  ESCROW_RELEASE: "Escrow Release",
  SUBSCRIPTION_FEE: "Subscription Fee",
  REFUND: "Refund",
};

const txTypeColors: Record<string, string> = {
  DEPOSIT: "text-emerald-600",
  WITHDRAWAL: "text-red-600",
  TRANSFER_IN: "text-emerald-600",
  TRANSFER_OUT: "text-red-600",
  PAYMENT_RECEIVED: "text-emerald-600",
  PAYMENT_SENT: "text-red-600",
  ESCROW_HOLD: "text-amber-600",
  ESCROW_RELEASE: "text-emerald-600",
  SUBSCRIPTION_FEE: "text-red-600",
  REFUND: "text-emerald-600",
};

const txTypeBadges: Record<string, string> = {
  DEPOSIT: "bg-emerald-50 text-emerald-700",
  WITHDRAWAL: "bg-red-50 text-red-700",
  TRANSFER_IN: "bg-blue-50 text-blue-700",
  TRANSFER_OUT: "bg-orange-50 text-orange-700",
  PAYMENT_RECEIVED: "bg-emerald-50 text-emerald-700",
  PAYMENT_SENT: "bg-red-50 text-red-700",
  ESCROW_HOLD: "bg-amber-50 text-amber-700",
  ESCROW_RELEASE: "bg-emerald-50 text-emerald-700",
  SUBSCRIPTION_FEE: "bg-purple-50 text-purple-700",
  REFUND: "bg-blue-50 text-blue-700",
};

const isCredit = (type: string) =>
  ["DEPOSIT", "TRANSFER_IN", "PAYMENT_RECEIVED", "ESCROW_RELEASE", "REFUND"].includes(type);

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

export function WalletDashboard({
  userId,
  wallet,
  role,
}: {
  userId: string;
  wallet: WalletData;
  role: "buyer" | "seller";
}) {
  const [showDeposit, setShowDeposit] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleDeposit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const result = await depositFunds(userId, parseFloat(amount), "Manual deposit");
      if (result.success) {
        setSuccess("Deposit successful!");
        setAmount("");
        setShowDeposit(false);
        setTimeout(() => setSuccess(""), 3000);
      }
    } catch {
      setError("Deposit failed");
    } finally {
      setLoading(false);
    }
  }

  async function handleWithdraw(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const result = await withdrawFunds(userId, parseFloat(amount), "Manual withdrawal");
      if (!result.success) {
        setError(result.error || "Withdrawal failed");
      } else {
        setSuccess("Withdrawal successful!");
        setAmount("");
        setShowWithdraw(false);
        setTimeout(() => setSuccess(""), 3000);
      }
    } catch {
      setError("Withdrawal failed");
    } finally {
      setLoading(false);
    }
  }

  const totalDeposited = wallet.transactions
    .filter((t) => t.type === "DEPOSIT" && t.status === "COMPLETED")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalWithdrawn = wallet.transactions
    .filter((t) => t.type === "WITHDRAWAL" && t.status === "COMPLETED")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalReceived = wallet.transactions
    .filter((t) => isCredit(t.type) && t.status === "COMPLETED")
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Wallet</h1>
        <p className="text-muted-foreground">
          Manage your funds, deposits, and withdrawals
        </p>
      </div>

      {error && (
        <div className="mb-6 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}
      {success && (
        <div className="mb-6 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          {success}
        </div>
      )}

      {/* Balance Card */}
      <div className="mb-8 rounded-2xl border border-primary/10 bg-gradient-to-br from-primary/5 to-emerald-50/50 p-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">
              Available Balance
            </p>
            <p className="text-4xl font-bold tracking-tight">
              {formatCurrency(wallet.balance)}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {wallet.currency} • Updated just now
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => {
                setShowDeposit(!showDeposit);
                setShowWithdraw(false);
                setAmount("");
                setError("");
              }}
              className="btn-primary rounded-xl px-6 py-3 text-sm font-semibold"
            >
              <span className="flex items-center gap-2">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                Deposit
              </span>
            </button>
            <button
              onClick={() => {
                setShowWithdraw(!showWithdraw);
                setShowDeposit(false);
                setAmount("");
                setError("");
              }}
              className="rounded-xl border-2 border-primary/20 bg-white px-6 py-3 text-sm font-semibold text-primary hover:bg-primary/5 transition-colors"
            >
              <span className="flex items-center gap-2">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
                Withdraw
              </span>
            </button>
          </div>
        </div>

        {/* Deposit/Withdraw Form */}
        {(showDeposit || showWithdraw) && (
          <form
            onSubmit={showDeposit ? handleDeposit : handleWithdraw}
            className="mt-6 flex items-end gap-4 rounded-xl bg-white/80 backdrop-blur-sm border border-primary/10 p-5"
          >
            <div className="flex-1">
              <label className="mb-2 block text-sm font-semibold">
                {showDeposit ? "Deposit" : "Withdraw"} Amount (USD)
              </label>
              <input
                type="number"
                min="1"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                placeholder="0.00"
                className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-lg font-semibold outline-none focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !amount}
              className="btn-primary rounded-xl px-8 py-3 text-sm font-semibold disabled:opacity-50"
            >
              {loading ? "Processing..." : showDeposit ? "Deposit Funds" : "Withdraw Funds"}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowDeposit(false);
                setShowWithdraw(false);
                setAmount("");
              }}
              className="rounded-xl border border-primary/10 px-4 py-3 text-sm text-muted-foreground hover:bg-primary/5"
            >
              Cancel
            </button>
          </form>
        )}
      </div>

      {/* Stats */}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-primary/10 bg-white p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
              <svg className="h-5 w-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <p className="text-sm text-muted-foreground">Total Deposited</p>
          </div>
          <p className="text-2xl font-bold">{formatCurrency(totalDeposited)}</p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50">
              <svg className="h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </div>
            <p className="text-sm text-muted-foreground">Total Withdrawn</p>
          </div>
          <p className="text-2xl font-bold">{formatCurrency(totalWithdrawn)}</p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
              <svg className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <p className="text-sm text-muted-foreground">Total {role === "seller" ? "Received" : "Credited"}</p>
          </div>
          <p className="text-2xl font-bold">{formatCurrency(totalReceived)}</p>
        </div>
      </div>

      {/* Transaction History */}
      <div className="rounded-2xl border border-primary/10 bg-white">
        <div className="border-b border-primary/5 px-6 py-4">
          <h2 className="text-lg font-semibold">Transaction History</h2>
        </div>

        {wallet.transactions.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/5">
              <svg className="h-7 w-7 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
              </svg>
            </div>
            <p className="font-medium">No transactions yet</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Deposit funds to get started
            </p>
          </div>
        ) : (
          <div className="divide-y divide-primary/5">
            {wallet.transactions.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between px-6 py-4 hover:bg-primary/[0.02] transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      isCredit(tx.type)
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-red-50 text-red-600"
                    }`}
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      {isCredit(tx.type) ? (
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                      )}
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium">
                      {tx.description || txTypeLabels[tx.type] || tx.type}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                          txTypeBadges[tx.type] || "bg-gray-50 text-gray-700"
                        }`}
                      >
                        {txTypeLabels[tx.type] || tx.type}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(tx.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                          hour: "numeric",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    className={`text-sm font-semibold ${
                      txTypeColors[tx.type] || "text-foreground"
                    }`}
                  >
                    {isCredit(tx.type) ? "+" : "-"}
                    {formatCurrency(tx.amount)}
                  </p>
                  <p
                    className={`text-xs font-medium ${
                      tx.status === "COMPLETED"
                        ? "text-emerald-600"
                        : tx.status === "FAILED"
                        ? "text-red-600"
                        : "text-amber-600"
                    }`}
                  >
                    {tx.status.charAt(0) + tx.status.slice(1).toLowerCase()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
