import { getDemoBuyer } from "@/lib/demo-user";
import { redirect } from "next/navigation";
import { getUserTickets } from "@/lib/actions/tickets";
import { HelpCenter } from "@/components/dashboard/help/help-center";

export default async function BuyerHelpPage() {
  const user = await getDemoBuyer();
  if (!user) redirect("/login");

  const tickets = await getUserTickets(user.id);

  const serialized = tickets.map((t) => ({
    ...t,
    createdAt: t.createdAt.toISOString(),
    updatedAt: t.updatedAt.toISOString(),
    messages: t.messages.map((m) => ({ content: m.content, sender: m.sender })),
  }));

  return <HelpCenter userId={user.id} tickets={serialized} />;
}
