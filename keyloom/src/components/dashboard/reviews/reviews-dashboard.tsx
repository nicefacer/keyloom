"use client";

import { useState } from "react";
import {
  createSuccessStory,
  deleteSuccessStory,
  requestInterview,
  cancelInterview,
} from "@/lib/actions/reviews";

type Story = {
  id: string;
  title: string;
  content: string;
  excerpt: string | null;
  metric: string | null;
  status: string;
  adminNotes: string | null;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

type Interview = {
  id: string;
  preferredDate: string | null;
  scheduledDate: string | null;
  duration: number;
  notes: string | null;
  adminNotes: string | null;
  status: string;
  meetingLink: string | null;
  createdAt: string;
  updatedAt: string;
};

type CommunityStory = {
  id: string;
  title: string;
  excerpt: string | null;
  metric: string | null;
  userName: string;
  userRole: string;
  publishedAt: string | null;
};

type Tab = "my-stories" | "book-interview" | "community";

const statusColors: Record<string, string> = {
  DRAFT: "bg-gray-100 text-gray-600",
  SUBMITTED: "bg-blue-50 text-blue-600",
  APPROVED: "bg-emerald-50 text-emerald-600",
  FEATURED: "bg-amber-50 text-amber-600",
  REJECTED: "bg-red-50 text-red-600",
  REQUESTED: "bg-blue-50 text-blue-600",
  SCHEDULED: "bg-emerald-50 text-emerald-600",
  COMPLETED: "bg-gray-100 text-gray-600",
  CANCELLED: "bg-red-50 text-red-600",
};

export function ReviewsDashboard({
  role,
  userId,
  myStories,
  myInterviews,
  communityStories,
}: {
  role: "buyer" | "seller";
  userId: string;
  myStories: Story[];
  myInterviews: Interview[];
  communityStories: CommunityStory[];
}) {
  const [tab, setTab] = useState<Tab>("my-stories");
  const [showForm, setShowForm] = useState(false);
  const [showInterviewForm, setShowInterviewForm] = useState(false);
  const [loading, setLoading] = useState(false);

  // Story form state
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [metric, setMetric] = useState("");

  // Interview form state
  const [preferredDate, setPreferredDate] = useState("");
  const [interviewNotes, setInterviewNotes] = useState("");

  async function handleSubmitStory(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await createSuccessStory({
        userId,
        title,
        content,
        excerpt: content.substring(0, 200),
        metric: metric || undefined,
      });
      setTitle("");
      setContent("");
      setMetric("");
      setShowForm(false);
      window.location.reload();
    } finally {
      setLoading(false);
    }
  }

  async function handleRequestInterview(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await requestInterview({
        userId,
        preferredDate: preferredDate || undefined,
        notes: interviewNotes || undefined,
      });
      setPreferredDate("");
      setInterviewNotes("");
      setShowInterviewForm(false);
      window.location.reload();
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteStory(storyId: string) {
    if (!confirm("Delete this story?")) return;
    await deleteSuccessStory(storyId);
    window.location.reload();
  }

  async function handleCancelInterview(bookingId: string) {
    if (!confirm("Cancel this interview request?")) return;
    await cancelInterview(bookingId);
    window.location.reload();
  }

  const tabs = [
    { id: "my-stories" as Tab, label: "My Stories", count: myStories.length },
    { id: "book-interview" as Tab, label: "Interviews", count: myInterviews.length },
    { id: "community" as Tab, label: "Community", count: communityStories.length },
  ];

  return (
    <div>
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Reviews & Stories</h1>
          <p className="text-muted-foreground">
            Share your success story and inspire others on Keyloom
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex items-center gap-1 rounded-xl bg-primary/5 p-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
              tab === t.id
                ? "bg-white text-primary shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t.label}
            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                tab === t.id
                  ? "bg-primary/10 text-primary"
                  : "bg-primary/5 text-muted-foreground"
              }`}
            >
              {t.count}
            </span>
          </button>
        ))}
      </div>

      {/* My Stories Tab */}
      {tab === "my-stories" && (
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Your Success Stories</h2>
            <button
              onClick={() => setShowForm(!showForm)}
              className="btn-primary rounded-xl px-4 py-2 text-sm"
            >
              {showForm ? "Cancel" : "+ Share Your Story"}
            </button>
          </div>

          {showForm && (
            <form
              onSubmit={handleSubmitStory}
              className="mb-6 rounded-2xl border border-primary/10 bg-white p-6 shadow-sm"
            >
              <h3 className="mb-4 text-lg font-semibold">Tell Your Story</h3>
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Title</label>
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    placeholder={
                      role === "buyer"
                        ? "e.g., How I bought my first investment property"
                        : "e.g., How Keyloom funds my retirement"
                    }
                    className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium">
                    Your Story
                  </label>
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    required
                    rows={6}
                    placeholder="Share your experience on Keyloom — what motivated you, what challenges you faced, and what results you achieved..."
                    className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium">
                    Key Metric (optional)
                  </label>
                  <input
                    value={metric}
                    onChange={(e) => setMetric(e.target.value)}
                    placeholder="e.g., $1,200/mo passive income, 3 properties in 18 months"
                    className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary rounded-xl px-6 py-2.5 text-sm"
                >
                  {loading ? "Submitting..." : "Submit for Review"}
                </button>
              </div>
            </form>
          )}

          {myStories.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-primary/20 bg-primary/5 p-12 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold">No stories yet</h3>
              <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
                Share your Keyloom journey to inspire others and get featured on our platform.
                Your story could appear on the login page!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {myStories.map((story) => (
                <div
                  key={story.id}
                  className="rounded-2xl border border-primary/10 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold">{story.title}</h3>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            statusColors[story.status] || ""
                          }`}
                        >
                          {story.status}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {story.content}
                      </p>
                      {story.metric && (
                        <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-600">
                          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                          </svg>
                          {story.metric}
                        </div>
                      )}
                      {story.adminNotes && (
                        <p className="mt-2 rounded-lg bg-amber-50 p-2.5 text-xs text-amber-700">
                          Admin feedback: {story.adminNotes}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      {(story.status === "DRAFT" || story.status === "REJECTED") && (
                        <button
                          onClick={() => handleDeleteStory(story.id)}
                          className="rounded-lg p-2 text-red-500 hover:bg-red-50 transition-colors"
                        >
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">
                    Submitted {new Date(story.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Book Interview Tab */}
      {tab === "book-interview" && (
        <div>
          <div className="mb-6 rounded-2xl border border-primary/10 bg-gradient-to-r from-primary/5 to-emerald-50 p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10">
                <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold">Share Your Experience</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Book an interview with our team to share your Keyloom journey. Your interview
                  will be featured on our blog and success stories page, inspiring others to
                  build wealth through seller-financed real estate.
                </p>
                <button
                  onClick={() => setShowInterviewForm(!showInterviewForm)}
                  className="btn-primary mt-4 rounded-xl px-4 py-2 text-sm"
                >
                  {showInterviewForm ? "Cancel" : "Request Interview"}
                </button>
              </div>
            </div>
          </div>

          {showInterviewForm && (
            <form
              onSubmit={handleRequestInterview}
              className="mb-6 rounded-2xl border border-primary/10 bg-white p-6 shadow-sm"
            >
              <h3 className="mb-4 text-lg font-semibold">Request an Interview</h3>
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium">
                    Preferred Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium">
                    What would you like to talk about?
                  </label>
                  <textarea
                    value={interviewNotes}
                    onChange={(e) => setInterviewNotes(e.target.value)}
                    rows={4}
                    placeholder="Tell us briefly about your experience and what you'd like to share..."
                    className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary rounded-xl px-6 py-2.5 text-sm"
                >
                  {loading ? "Submitting..." : "Submit Request"}
                </button>
              </div>
            </form>
          )}

          {myInterviews.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-primary/20 bg-primary/5 p-12 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold">No interviews yet</h3>
              <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
                Request an interview to share your experience with the Keyloom community.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {myInterviews.map((interview) => (
                <div
                  key={interview.id}
                  className="rounded-2xl border border-primary/10 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            statusColors[interview.status] || ""
                          }`}
                        >
                          {interview.status}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {interview.duration} min interview
                        </span>
                      </div>
                      {interview.scheduledDate && (
                        <p className="text-sm font-medium">
                          Scheduled: {new Date(interview.scheduledDate).toLocaleString()}
                        </p>
                      )}
                      {interview.preferredDate && !interview.scheduledDate && (
                        <p className="text-sm text-muted-foreground">
                          Preferred: {new Date(interview.preferredDate).toLocaleString()}
                        </p>
                      )}
                      {interview.notes && (
                        <p className="mt-2 text-sm text-muted-foreground">
                          {interview.notes}
                        </p>
                      )}
                      {interview.meetingLink && (
                        <a
                          href={interview.meetingLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-emerald-700"
                        >
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                          </svg>
                          Join Meeting
                        </a>
                      )}
                      {interview.adminNotes && (
                        <p className="mt-2 rounded-lg bg-amber-50 p-2.5 text-xs text-amber-700">
                          Admin note: {interview.adminNotes}
                        </p>
                      )}
                    </div>
                    {interview.status === "REQUESTED" && (
                      <button
                        onClick={() => handleCancelInterview(interview.id)}
                        className="rounded-lg px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">
                    Requested {new Date(interview.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Community Stories Tab */}
      {tab === "community" && (
        <div>
          <h2 className="mb-4 text-lg font-semibold">Community Success Stories</h2>
          {communityStories.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-primary/20 bg-primary/5 p-12 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold">No community stories yet</h3>
              <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
                Be the first to share your success story! Your experience could inspire others.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {communityStories.map((story) => (
                <div
                  key={story.id}
                  className="rounded-2xl border border-primary/10 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-emerald-600 text-sm font-bold text-white">
                      {story.userName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .substring(0, 2)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{story.userName}</p>
                      <p className="text-xs text-muted-foreground capitalize">
                        {story.userRole.toLowerCase()}
                      </p>
                    </div>
                  </div>
                  <h3 className="text-base font-semibold mb-2">{story.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {story.excerpt || ""}
                  </p>
                  {story.metric && (
                    <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-600">
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                      {story.metric}
                    </div>
                  )}
                  {story.publishedAt && (
                    <p className="mt-3 text-xs text-muted-foreground">
                      {new Date(story.publishedAt).toLocaleDateString()}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
