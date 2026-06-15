import { getDemoBuyer } from "@/lib/demo-user";
import { getConversations } from "@/lib/queries/messages";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function BuyerMessages() {
  const user = await getDemoBuyer();
  if (!user) redirect("/login");

  const conversations = await getConversations(user.id);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Messages</h1>
        <p className="text-muted-foreground">
          Communicate with sellers about properties
        </p>
      </div>

      {conversations.length === 0 ? (
        <div className="rounded-xl border bg-card p-12 text-center">
          <p className="text-lg font-medium">No conversations yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Start a conversation by messaging a seller from a property listing
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {conversations.map((conv) => (
            <Link
              key={`${conv.otherUser?.id}-${conv.property?.id}`}
              href={`/dashboard/buyer/messages/${conv.otherUser?.id}${conv.property ? `?propertyId=${conv.property.id}` : ""}`}
              className="flex items-center gap-4 rounded-2xl border border-primary/10 bg-white p-4 transition hover:border-primary/50 hover:shadow-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-sm font-medium">
                {conv.otherUser?.name?.charAt(0) || "?"}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="font-medium truncate">
                    {conv.otherUser?.name}
                  </p>
                  {conv.lastMessage && (
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {new Date(conv.lastMessage.createdAt).toLocaleDateString()}
                    </span>
                  )}
                </div>
                {conv.property && (
                  <p className="text-xs text-primary truncate">
                    Re: {conv.property.title}
                  </p>
                )}
                {conv.lastMessage && (
                  <p className="mt-0.5 text-sm text-muted-foreground truncate">
                    {conv.lastMessage.content}
                  </p>
                )}
              </div>
              {conv.unreadCount > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {conv.unreadCount}
                </span>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
