import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { ProfileSettingsForm } from "@/components/dashboard/settings/profile-settings-form";
import { NotificationPreferences } from "@/components/dashboard/settings/notification-preferences";

export default async function SellerSettings() {
  const session = await auth();
  if (!session?.user?.id) redirect("/auth/login");

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      image: true,
      identityVerified: true,
      incomeVerified: true,
      role: true,
      createdAt: true,
    },
  });

  if (!user) redirect("/auth/login");

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account and preferences
        </p>
      </div>
      <ProfileSettingsForm user={user} />
      <div className="mt-8">
        <NotificationPreferences />
      </div>
    </div>
  );
}
