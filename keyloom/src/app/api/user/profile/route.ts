import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { name, phone, avatarUrl } = await request.json();

  await prisma.user.update({
    where: { id: session.user.id },
    data: {
      ...(name !== undefined && { name }),
      ...(phone !== undefined && { phone }),
      ...(avatarUrl !== undefined && { image: avatarUrl }),
    },
  });

  if (avatarUrl !== undefined) {
    await prisma.profile.upsert({
      where: { userId: session.user.id },
      update: { avatarUrl },
      create: { userId: session.user.id, avatarUrl },
    });
  }

  return NextResponse.json({ success: true });
}
