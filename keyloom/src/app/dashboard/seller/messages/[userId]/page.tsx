import { getDemoSeller } from "@/lib/demo-user";
import { getMessages } from "@/lib/queries/messages";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ChatView } from "@/components/dashboard/chat-view";

export default async function SellerChat({
  params,
  searchParams,
}: {
  params: Promise<{ userId: string }>;
  searchParams: Promise<{ propertyId?: string }>;
}) {
  const { userId: otherUserId } = await params;
  const { propertyId } = await searchParams;
  const user = await getDemoSeller();
  if (!user) redirect("/login");

  const messages = await getMessages(user.id, otherUserId, propertyId || null);

  return (
    <div>
      <Link
        href="/dashboard/seller/messages"
        className="mb-4 inline-flex text-sm text-muted-foreground hover:text-foreground"
      >
        &larr; Back to messages
      </Link>
      <ChatView
        currentUserId={user.id}
        otherUserId={otherUserId}
        propertyId={propertyId}
        messages={messages.map((m) => ({
          id: m.id,
          content: m.content,
          senderId: m.senderId,
          senderName: m.sender.name || "Unknown",
          createdAt: m.createdAt.toISOString(),
          fileUrl: m.fileUrl,
          fileName: m.fileName,
        }))}
      />
    </div>
  );
}
