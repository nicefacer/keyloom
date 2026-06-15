import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const DEFAULT_PREFS = {
  PAYMENT_RECEIVED: true,
  PAYMENT_DUE: true,
  PAYMENT_LATE: true,
  OFFER_RECEIVED: true,
  OFFER_ACCEPTED: true,
  OFFER_REJECTED: true,
  AGREEMENT_CREATED: true,
  AGREEMENT_SIGNED: true,
  MESSAGE_RECEIVED: true,
  VERIFICATION_COMPLETE: true,
  DEFAULT_NOTICE: true,
  SYSTEM: true,
};

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const profile = await prisma.profile.findUnique({
    where: { userId: session.user.id },
    select: { notificationPrefs: true },
  });

  const prefs = (profile?.notificationPrefs as Record<string, boolean>) || DEFAULT_PREFS;
  return NextResponse.json({ prefs: { ...DEFAULT_PREFS, ...prefs } });
}

export async function PATCH(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { prefs } = await request.json();

  await prisma.profile.upsert({
    where: { userId: session.user.id },
    update: { notificationPrefs: prefs },
    create: { userId: session.user.id, notificationPrefs: prefs },
  });

  return NextResponse.json({ success: true });
}
