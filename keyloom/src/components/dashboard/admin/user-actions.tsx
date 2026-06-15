"use client";

import { useState, useTransition } from "react";
import {
  verifyUser,
  rejectVerification,
  changeUserRole,
  suspendUser,
} from "@/lib/actions/admin";

interface UserActionsProps {
  userId: string;
  role: string;
  identityVerified: string;
  incomeVerified: string;
}

export function UserActions({
  userId,
  role,
  identityVerified,
  incomeVerified,
}: UserActionsProps) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  function run(action: () => Promise<void>) {
    startTransition(async () => {
      await action();
      setOpen(false);
    });
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        disabled={isPending}
        className="inline-flex items-center rounded-md border px-2.5 py-1.5 text-xs font-medium hover:bg-muted transition disabled:opacity-50"
      >
        {isPending ? "..." : "Actions"}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-50 mt-1 w-48 rounded-lg border bg-popover p-1 shadow-lg">
            {identityVerified !== "VERIFIED" && (
              <button
                onClick={() => run(() => verifyUser(userId, "identityVerified"))}
                className="flex w-full items-center rounded-md px-3 py-2 text-xs hover:bg-muted transition"
              >
                Verify Identity
              </button>
            )}
            {incomeVerified !== "VERIFIED" && (
              <button
                onClick={() => run(() => verifyUser(userId, "incomeVerified"))}
                className="flex w-full items-center rounded-md px-3 py-2 text-xs hover:bg-muted transition"
              >
                Verify Income
              </button>
            )}
            {identityVerified === "PENDING" && (
              <button
                onClick={() =>
                  run(() => rejectVerification(userId, "identityVerified"))
                }
                className="flex w-full items-center rounded-md px-3 py-2 text-xs text-yellow-600 hover:bg-muted transition"
              >
                Reject Identity
              </button>
            )}
            {incomeVerified === "PENDING" && (
              <button
                onClick={() =>
                  run(() => rejectVerification(userId, "incomeVerified"))
                }
                className="flex w-full items-center rounded-md px-3 py-2 text-xs text-yellow-600 hover:bg-muted transition"
              >
                Reject Income
              </button>
            )}

            <div className="my-1 border-t" />

            {role !== "ADMIN" && (
              <button
                onClick={() =>
                  run(() =>
                    changeUserRole(
                      userId,
                      role === "SELLER" ? "BUYER" : "SELLER"
                    )
                  )
                }
                className="flex w-full items-center rounded-md px-3 py-2 text-xs hover:bg-muted transition"
              >
                Switch to {role === "SELLER" ? "Buyer" : "Seller"}
              </button>
            )}
            {role !== "ADMIN" && (
              <button
                onClick={() => run(() => changeUserRole(userId, "ADMIN"))}
                className="flex w-full items-center rounded-md px-3 py-2 text-xs hover:bg-muted transition"
              >
                Promote to Admin
              </button>
            )}

            <div className="my-1 border-t" />

            <button
              onClick={() => run(() => suspendUser(userId))}
              className="flex w-full items-center rounded-md px-3 py-2 text-xs text-red-600 hover:bg-red-50 transition"
            >
              Suspend User
            </button>
          </div>
        </>
      )}
    </div>
  );
}
