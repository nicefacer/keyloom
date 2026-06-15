"use client";

import { useState } from "react";
import { createTicket, addTicketMessage, closeTicket, reopenTicket } from "@/lib/actions/tickets";

type TicketSummary = {
  id: string;
  subject: string;
  category: string;
  priority: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  _count: { messages: number };
  messages: { content: string; sender: { name: string | null } }[];
};

type Message = {
  id: string;
  content: string;
  isStaff: boolean;
  createdAt: string;
  sender: { id: string; name: string | null; role: string };
};

type TicketDetail = {
  id: string;
  subject: string;
  category: string;
  priority: string;
  status: string;
  createdAt: string;
  messages: Message[];
};

type Props = {
  userId: string;
  tickets: TicketSummary[];
};

const categories = [
  { value: "ACCOUNT", label: "Account" },
  { value: "PAYMENT", label: "Payment" },
  { value: "PROPERTY", label: "Property" },
  { value: "AGREEMENT", label: "Agreement" },
  { value: "TECHNICAL", label: "Technical" },
  { value: "VERIFICATION", label: "Verification" },
  { value: "OTHER", label: "Other" },
];

const priorities = [
  { value: "LOW", label: "Low" },
  { value: "MEDIUM", label: "Medium" },
  { value: "HIGH", label: "High" },
  { value: "URGENT", label: "Urgent" },
];

const statusColors: Record<string, string> = {
  OPEN: "bg-blue-100 text-blue-700",
  IN_PROGRESS: "bg-amber-100 text-amber-700",
  WAITING: "bg-purple-100 text-purple-700",
  RESOLVED: "bg-green-100 text-green-700",
  CLOSED: "bg-gray-100 text-gray-600",
};

const priorityColors: Record<string, string> = {
  LOW: "bg-gray-100 text-gray-600",
  MEDIUM: "bg-blue-100 text-blue-700",
  HIGH: "bg-orange-100 text-orange-700",
  URGENT: "bg-red-100 text-red-700",
};

const faqs = [
  { q: "How do I make my monthly payment?", a: "Navigate to Payments in your dashboard. Click 'Make Payment' on the upcoming payment. You can pay from your Keyloom wallet or via bank transfer." },
  { q: "What happens if I miss a payment?", a: "There's typically a grace period (usually 15 days) defined in your agreement. After that, a late fee applies. Continued missed payments may trigger default proceedings per your contract terms." },
  { q: "How do I get verified?", a: "Go to Settings > Verification in your dashboard. You'll need to provide government-issued ID, proof of address, and connect your bank for income verification." },
  { q: "Can I sell a property I purchased through Keyloom?", a: "This depends on your agreement terms. Some contracts allow early payoff and resale, while others may have restrictions. Check your agreement or contact support." },
  { q: "How does escrow work?", a: "Escrow holds funds securely during the agreement process. Down payments are held in escrow until all conditions are met, then released to the seller." },
  { q: "What fees does Keyloom charge?", a: "Keyloom charges a flat 2.5% fee on payments received by sellers. Buyers pay no platform fees. There are no hidden charges." },
];

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export function HelpCenter({ userId, tickets: initialTickets }: Props) {
  const [tickets, setTickets] = useState(initialTickets);
  const [view, setView] = useState<"list" | "detail" | "new">("list");
  const [activeTicket, setActiveTicket] = useState<TicketDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [replyContent, setReplyContent] = useState("");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [filter, setFilter] = useState<string>("all");

  const filteredTickets = filter === "all" ? tickets : tickets.filter((t) => t.status === filter);
  const openCount = tickets.filter((t) => t.status !== "CLOSED" && t.status !== "RESOLVED").length;

  async function handleCreate(formData: FormData) {
    setLoading(true);
    try {
      const result = await createTicket({
        userId,
        subject: formData.get("subject") as string,
        category: formData.get("category") as string,
        priority: formData.get("priority") as string,
        message: formData.get("message") as string,
      });
      setTickets((prev) => [
        {
          ...result,
          createdAt: result.createdAt.toISOString(),
          updatedAt: result.updatedAt.toISOString(),
          messages: result.messages.map((m) => ({ content: m.content, sender: m.sender })),
        } as TicketSummary,
        ...prev,
      ]);
      setView("list");
    } finally {
      setLoading(false);
    }
  }

  async function handleViewTicket(ticketId: string) {
    setLoading(true);
    try {
      const { getTicketDetail } = await import("@/lib/actions/tickets");
      const detail = await getTicketDetail(ticketId);
      if (detail) {
        setActiveTicket({
          ...detail,
          createdAt: detail.createdAt.toISOString(),
          messages: detail.messages.map((m) => ({
            ...m,
            createdAt: m.createdAt.toISOString(),
            sender: m.sender,
          })),
        });
        setView("detail");
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleReply() {
    if (!replyContent.trim() || !activeTicket) return;
    setLoading(true);
    try {
      const result = await addTicketMessage({
        ticketId: activeTicket.id,
        senderId: userId,
        content: replyContent,
      });
      setActiveTicket((prev) =>
        prev
          ? {
              ...prev,
              messages: [
                ...prev.messages,
                { id: result.id, content: result.content, isStaff: false, createdAt: result.createdAt.toISOString(), sender: { id: userId, name: "You", role: "USER" } },
              ],
            }
          : prev
      );
      setReplyContent("");
    } finally {
      setLoading(false);
    }
  }

  async function handleClose() {
    if (!activeTicket) return;
    await closeTicket(activeTicket.id);
    setActiveTicket((prev) => (prev ? { ...prev, status: "CLOSED" } : prev));
    setTickets((prev) => prev.map((t) => (t.id === activeTicket.id ? { ...t, status: "CLOSED" } : t)));
  }

  async function handleReopen() {
    if (!activeTicket) return;
    await reopenTicket(activeTicket.id);
    setActiveTicket((prev) => (prev ? { ...prev, status: "OPEN" } : prev));
    setTickets((prev) => prev.map((t) => (t.id === activeTicket.id ? { ...t, status: "OPEN" } : t)));
  }

  // Detail view
  if (view === "detail" && activeTicket) {
    return (
      <div>
        <button onClick={() => { setView("list"); setActiveTicket(null); }} className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" /></svg>
          Back to Help Center
        </button>

        <div className="rounded-2xl border border-primary/10 bg-white p-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[activeTicket.status]}`}>
                  {activeTicket.status.replace("_", " ")}
                </span>
                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${priorityColors[activeTicket.priority]}`}>
                  {activeTicket.priority}
                </span>
                <span className="text-xs text-muted-foreground bg-muted rounded-full px-2 py-0.5">
                  {categories.find((c) => c.value === activeTicket.category)?.label}
                </span>
              </div>
              <h2 className="text-xl font-bold">{activeTicket.subject}</h2>
              <p className="text-xs text-muted-foreground mt-1">Created {timeAgo(activeTicket.createdAt)}</p>
            </div>
            <div className="flex gap-2">
              {activeTicket.status !== "CLOSED" ? (
                <button onClick={handleClose} className="rounded-lg border border-primary/20 px-3 py-1.5 text-xs font-medium hover:bg-red-50 hover:text-red-600 hover:border-red-200">
                  Close Ticket
                </button>
              ) : (
                <button onClick={handleReopen} className="rounded-lg border border-primary/20 px-3 py-1.5 text-xs font-medium hover:bg-primary/5">
                  Reopen
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="mt-4 space-y-3">
          {activeTicket.messages.map((msg) => (
            <div key={msg.id} className={`rounded-xl p-4 ${msg.isStaff ? "bg-primary/5 border border-primary/10 ml-8" : "bg-white border border-primary/10 mr-8"}`}>
              <div className="flex items-center gap-2 mb-2">
                <div className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold ${msg.isStaff ? "bg-primary text-white" : "bg-primary/10 text-primary"}`}>
                  {msg.sender.name?.[0] || "?"}
                </div>
                <span className="text-sm font-medium">{msg.sender.name}</span>
                {msg.isStaff && <span className="text-[10px] font-medium bg-primary/10 text-primary rounded-full px-1.5 py-0.5">Staff</span>}
                <span className="text-xs text-muted-foreground">{timeAgo(msg.createdAt)}</span>
              </div>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
            </div>
          ))}
        </div>

        {/* Reply */}
        {activeTicket.status !== "CLOSED" && (
          <div className="mt-4 rounded-xl border border-primary/10 bg-white p-4">
            <textarea
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
              placeholder="Type your reply..."
              className="w-full rounded-lg border border-primary/20 p-3 text-sm min-h-[80px] focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <div className="mt-2 flex justify-end">
              <button onClick={handleReply} disabled={loading || !replyContent.trim()} className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50">
                {loading ? "Sending..." : "Send Reply"}
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // New ticket form
  if (view === "new") {
    return (
      <div>
        <button onClick={() => setView("list")} className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" /></svg>
          Back to Help Center
        </button>

        <div className="rounded-2xl border border-primary/10 bg-white p-6">
          <h2 className="text-lg font-bold mb-4">Submit a Ticket</h2>
          <form action={handleCreate} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Subject</label>
              <input name="subject" required className="mt-1 w-full rounded-lg border border-primary/20 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="Brief description of your issue" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium">Category</label>
                <select name="category" defaultValue="OTHER" className="mt-1 w-full rounded-lg border border-primary/20 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
                  {categories.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Priority</label>
                <select name="priority" defaultValue="MEDIUM" className="mt-1 w-full rounded-lg border border-primary/20 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
                  {priorities.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Message</label>
              <textarea name="message" required className="mt-1 w-full rounded-lg border border-primary/20 p-3 text-sm min-h-[120px] focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="Describe your issue in detail..." />
            </div>
            <div className="flex gap-2">
              <button type="submit" disabled={loading} className="rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50">
                {loading ? "Submitting..." : "Submit Ticket"}
              </button>
              <button type="button" onClick={() => setView("list")} className="rounded-lg border border-primary/20 px-4 py-2.5 text-sm font-medium hover:bg-primary/5">Cancel</button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // List view
  return (
    <div>
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Help Center</h1>
          <p className="text-muted-foreground">Get help and track your support tickets</p>
        </div>
        <button onClick={() => setView("new")} className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
          New Ticket
        </button>
      </div>

      {/* Stats */}
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-primary/10 bg-white p-5">
          <p className="text-sm text-muted-foreground">Open Tickets</p>
          <p className="mt-1 text-2xl font-bold text-primary">{openCount}</p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-5">
          <p className="text-sm text-muted-foreground">Total Tickets</p>
          <p className="mt-1 text-2xl font-bold">{tickets.length}</p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-5">
          <p className="text-sm text-muted-foreground">Avg. Response</p>
          <p className="mt-1 text-2xl font-bold">~2 hours</p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-6 rounded-2xl border border-primary/10 bg-white p-6">
        <h2 className="text-lg font-semibold mb-4">Frequently Asked Questions</h2>
        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-primary/5 last:border-0">
              <button
                onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                className="flex w-full items-center justify-between py-3 text-left text-sm font-medium hover:text-primary"
              >
                {faq.q}
                <svg className={`h-4 w-4 shrink-0 transition ${expandedFaq === i ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </button>
              {expandedFaq === i && (
                <p className="pb-3 text-sm text-muted-foreground">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Ticket Filter & List */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Your Tickets</h2>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-lg border border-primary/20 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
        >
          <option value="all">All ({tickets.length})</option>
          <option value="OPEN">Open</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="WAITING">Waiting</option>
          <option value="RESOLVED">Resolved</option>
          <option value="CLOSED">Closed</option>
        </select>
      </div>

      {filteredTickets.length === 0 ? (
        <div className="rounded-xl border bg-card p-12 text-center">
          <p className="text-lg font-medium">{filter === "all" ? "No tickets yet" : `No ${filter.toLowerCase().replace("_", " ")} tickets`}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {filter === "all" ? "Check the FAQ above or submit a new ticket" : "Try a different filter"}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredTickets.map((ticket) => (
            <button
              key={ticket.id}
              onClick={() => handleViewTicket(ticket.id)}
              className="w-full rounded-2xl border border-primary/10 bg-white p-5 text-left transition hover:shadow-sm hover:border-primary/20"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[ticket.status]}`}>
                      {ticket.status.replace("_", " ")}
                    </span>
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${priorityColors[ticket.priority]}`}>
                      {ticket.priority}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {categories.find((c) => c.value === ticket.category)?.label}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold truncate">{ticket.subject}</h3>
                  {ticket.messages[0] && (
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-1">{ticket.messages[0].content}</p>
                  )}
                </div>
                <div className="ml-4 text-right shrink-0">
                  <p className="text-xs text-muted-foreground">{timeAgo(ticket.updatedAt)}</p>
                  <p className="text-xs text-muted-foreground mt-1">{ticket._count.messages} messages</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
