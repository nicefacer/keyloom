"use client";

import { useState } from "react";
import {
  approveStory,
  featureStory,
  rejectStory,
  scheduleInterview,
  completeInterview,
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
  userName: string;
  userEmail: string;
  userRole: string;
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
  userName: string;
  userEmail: string;
  userRole: string;
};

type Tab = "stories" | "interviews";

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

export function AdminReviewsClient({
  stories,
  interviews,
}: {
  stories: Story[];
  interviews: Interview[];
}) {
  const [tab, setTab] = useState<Tab>("stories");
  const [filter, setFilter] = useState("ALL");
  const [expandedStory, setExpandedStory] = useState<string | null>(null);
  const [scheduleModal, setScheduleModal] = useState<string | null>(null);
  const [scheduleDate, setScheduleDate] = useState("");
  const [scheduleMeetingLink, setScheduleMeetingLink] = useState("");
  const [scheduleNotes, setScheduleNotes] = useState("");
  const [adminNotesInput, setAdminNotesInput] = useState("");
  const [loading, setLoading] = useState(false);

  const pendingStories = stories.filter((s) => s.status === "SUBMITTED").length;
  const pendingInterviews = interviews.filter((i) => i.status === "REQUESTED").length;

  const filteredStories =
    filter === "ALL" ? stories : stories.filter((s) => s.status === filter);
  const filteredInterviews =
    filter === "ALL" ? interviews : interviews.filter((i) => i.status === filter);

  async function handleApprove(storyId: string) {
    setLoading(true);
    await approveStory(storyId, adminNotesInput || undefined);
    setAdminNotesInput("");
    setLoading(false);
    window.location.reload();
  }

  async function handleFeature(storyId: string) {
    setLoading(true);
    await featureStory(storyId);
    setLoading(false);
    window.location.reload();
  }

  async function handleReject(storyId: string) {
    setLoading(true);
    await rejectStory(storyId, adminNotesInput || undefined);
    setAdminNotesInput("");
    setLoading(false);
    window.location.reload();
  }

  async function handleSchedule(bookingId: string) {
    if (!scheduleDate) return;
    setLoading(true);
    await scheduleInterview(bookingId, {
      scheduledDate: scheduleDate,
      meetingLink: scheduleMeetingLink || undefined,
      adminNotes: scheduleNotes || undefined,
    });
    setScheduleModal(null);
    setScheduleDate("");
    setScheduleMeetingLink("");
    setScheduleNotes("");
    setLoading(false);
    window.location.reload();
  }

  async function handleComplete(bookingId: string) {
    setLoading(true);
    await completeInterview(bookingId);
    setLoading(false);
    window.location.reload();
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Review Management</h1>
        <p className="text-muted-foreground">
          Manage success stories and interview requests
        </p>
      </div>

      {/* Stats */}
      <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-2xl border border-primary/10 bg-white p-4">
          <p className="text-sm text-muted-foreground">Total Stories</p>
          <p className="mt-1 text-2xl font-bold">{stories.length}</p>
        </div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <p className="text-sm text-amber-700">Pending Review</p>
          <p className="mt-1 text-2xl font-bold text-amber-700">{pendingStories}</p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-4">
          <p className="text-sm text-muted-foreground">Total Interviews</p>
          <p className="mt-1 text-2xl font-bold">{interviews.length}</p>
        </div>
        <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4">
          <p className="text-sm text-blue-700">Pending Scheduling</p>
          <p className="mt-1 text-2xl font-bold text-blue-700">{pendingInterviews}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-4 flex items-center gap-4">
        <div className="flex items-center gap-1 rounded-xl bg-primary/5 p-1">
          <button
            onClick={() => {
              setTab("stories");
              setFilter("ALL");
            }}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
              tab === "stories"
                ? "bg-white text-primary shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Stories
          </button>
          <button
            onClick={() => {
              setTab("interviews");
              setFilter("ALL");
            }}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
              tab === "interviews"
                ? "bg-white text-primary shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Interviews
          </button>
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-xl border border-primary/10 bg-white px-3 py-2 text-sm outline-none focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
        >
          <option value="ALL">All Status</option>
          {tab === "stories" ? (
            <>
              <option value="SUBMITTED">Submitted</option>
              <option value="APPROVED">Approved</option>
              <option value="FEATURED">Featured</option>
              <option value="REJECTED">Rejected</option>
            </>
          ) : (
            <>
              <option value="REQUESTED">Requested</option>
              <option value="SCHEDULED">Scheduled</option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
            </>
          )}
        </select>
      </div>

      {/* Stories Tab */}
      {tab === "stories" && (
        <div className="space-y-4">
          {filteredStories.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-primary/20 bg-primary/5 p-12 text-center">
              <p className="text-muted-foreground">No stories found</p>
            </div>
          ) : (
            filteredStories.map((story) => (
              <div
                key={story.id}
                className="rounded-2xl border border-primary/10 bg-white shadow-sm"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-base font-semibold">{story.title}</h3>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            statusColors[story.status] || ""
                          }`}
                        >
                          {story.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">
                          {story.userName}
                        </span>
                        <span>·</span>
                        <span>{story.userEmail}</span>
                        <span>·</span>
                        <span className="capitalize">
                          {story.userRole.toLowerCase()}
                        </span>
                        <span>·</span>
                        <span>
                          {new Date(story.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() =>
                        setExpandedStory(
                          expandedStory === story.id ? null : story.id
                        )
                      }
                      className="rounded-lg p-2 hover:bg-primary/5 transition-colors"
                    >
                      <svg
                        className={`h-5 w-5 transition-transform ${
                          expandedStory === story.id ? "rotate-180" : ""
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                  </div>

                  {expandedStory === story.id && (
                    <div className="mt-4 space-y-4">
                      <div className="rounded-xl bg-gray-50 p-4">
                        <p className="text-sm whitespace-pre-wrap">{story.content}</p>
                      </div>
                      {story.metric && (
                        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-600">
                          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                          </svg>
                          {story.metric}
                        </div>
                      )}

                      {story.status === "SUBMITTED" && (
                        <div className="border-t border-primary/5 pt-4">
                          <div className="mb-3">
                            <label className="mb-1 block text-xs font-medium text-muted-foreground">
                              Admin Notes (optional)
                            </label>
                            <input
                              value={adminNotesInput}
                              onChange={(e) =>
                                setAdminNotesInput(e.target.value)
                              }
                              placeholder="Add feedback for the user..."
                              className="w-full rounded-lg border border-primary/10 px-3 py-2 text-sm outline-none focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
                            />
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleApprove(story.id)}
                              disabled={loading}
                              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 transition-colors"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleFeature(story.id)}
                              disabled={loading}
                              className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-white hover:bg-amber-600 transition-colors"
                            >
                              Feature
                            </button>
                            <button
                              onClick={() => handleReject(story.id)}
                              disabled={loading}
                              className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600 transition-colors"
                            >
                              Reject
                            </button>
                          </div>
                        </div>
                      )}

                      {story.status === "APPROVED" && (
                        <div className="border-t border-primary/5 pt-4">
                          <button
                            onClick={() => handleFeature(story.id)}
                            disabled={loading}
                            className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-white hover:bg-amber-600 transition-colors"
                          >
                            Promote to Featured
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Interviews Tab */}
      {tab === "interviews" && (
        <div className="space-y-4">
          {filteredInterviews.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-primary/20 bg-primary/5 p-12 text-center">
              <p className="text-muted-foreground">No interview requests found</p>
            </div>
          ) : (
            filteredInterviews.map((interview) => (
              <div
                key={interview.id}
                className="rounded-2xl border border-primary/10 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-semibold">{interview.userName}</span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          statusColors[interview.status] || ""
                        }`}
                      >
                        {interview.status}
                      </span>
                      <span className="rounded-full bg-primary/5 px-2.5 py-0.5 text-xs font-medium capitalize text-primary">
                        {interview.userRole.toLowerCase()}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {interview.userEmail} · {interview.duration} min ·
                      Requested {new Date(interview.createdAt).toLocaleDateString()}
                    </p>
                    {interview.preferredDate && (
                      <p className="mt-1 text-sm">
                        Preferred: {new Date(interview.preferredDate).toLocaleString()}
                      </p>
                    )}
                    {interview.scheduledDate && (
                      <p className="mt-1 text-sm font-medium text-emerald-600">
                        Scheduled: {new Date(interview.scheduledDate).toLocaleString()}
                      </p>
                    )}
                    {interview.notes && (
                      <p className="mt-2 text-sm text-muted-foreground">
                        &ldquo;{interview.notes}&rdquo;
                      </p>
                    )}
                    {interview.meetingLink && (
                      <p className="mt-1 text-sm text-primary">
                        Meeting: {interview.meetingLink}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {interview.status === "REQUESTED" && (
                      <button
                        onClick={() => setScheduleModal(interview.id)}
                        className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 transition-colors"
                      >
                        Schedule
                      </button>
                    )}
                    {interview.status === "SCHEDULED" && (
                      <button
                        onClick={() => handleComplete(interview.id)}
                        disabled={loading}
                        className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 transition-colors"
                      >
                        Mark Complete
                      </button>
                    )}
                  </div>
                </div>

                {/* Schedule Modal */}
                {scheduleModal === interview.id && (
                  <div className="mt-4 border-t border-primary/5 pt-4">
                    <h4 className="mb-3 text-sm font-semibold">
                      Schedule Interview
                    </h4>
                    <div className="space-y-3">
                      <div>
                        <label className="mb-1 block text-xs font-medium">
                          Date & Time
                        </label>
                        <input
                          type="datetime-local"
                          value={scheduleDate}
                          onChange={(e) => setScheduleDate(e.target.value)}
                          className="w-full rounded-lg border border-primary/10 px-3 py-2 text-sm outline-none focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-medium">
                          Meeting Link
                        </label>
                        <input
                          value={scheduleMeetingLink}
                          onChange={(e) =>
                            setScheduleMeetingLink(e.target.value)
                          }
                          placeholder="https://meet.google.com/..."
                          className="w-full rounded-lg border border-primary/10 px-3 py-2 text-sm outline-none focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-medium">
                          Notes for User
                        </label>
                        <input
                          value={scheduleNotes}
                          onChange={(e) => setScheduleNotes(e.target.value)}
                          placeholder="Any preparation notes..."
                          className="w-full rounded-lg border border-primary/10 px-3 py-2 text-sm outline-none focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleSchedule(interview.id)}
                          disabled={loading || !scheduleDate}
                          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 transition-colors disabled:opacity-50"
                        >
                          {loading ? "Scheduling..." : "Confirm Schedule"}
                        </button>
                        <button
                          onClick={() => setScheduleModal(null)}
                          className="rounded-lg border border-primary/10 px-4 py-2 text-sm font-medium hover:bg-primary/5 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
