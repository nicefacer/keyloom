"use client";

import { useState } from "react";
import { createForumPost, createForumReply, deleteForumPost, deleteForumReply } from "@/lib/actions/forum";

type Author = {
  id: string;
  name: string | null;
  role: string;
  image: string | null;
};

type Reply = {
  id: string;
  postId: string;
  authorId: string;
  content: string;
  createdAt: string;
  author: Author;
};

type Post = {
  id: string;
  categoryId: string;
  authorId: string;
  title: string;
  content: string;
  isPinned: boolean;
  isLocked: boolean;
  views: number;
  createdAt: string;
  author: Author;
  category: { id: string; name: string };
  _count: { replies: number };
  replies?: Reply[];
};

type Category = {
  id: string;
  name: string;
  description: string | null;
  icon: string | null;
  _count: { posts: number };
};

type Props = {
  userId: string;
  userRole: string;
  categories: Category[];
  posts: Post[];
};

const categoryIcons: Record<string, string> = {
  "General Discussion": "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
  "Seller Tips": "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
  "Buyer Questions": "M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  "Legal & Compliance": "M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3",
  "Success Stories": "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
  "Market Insights": "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
};

const defaultIcon = "M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z";

const roleColors: Record<string, string> = {
  SELLER: "bg-primary/10 text-primary",
  BUYER: "bg-blue-100 text-blue-700",
  ADMIN: "bg-purple-100 text-purple-700",
};

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString();
}

export function CommunityForum({ userId, userRole, categories, posts: initialPosts }: Props) {
  const [posts, setPosts] = useState(initialPosts);
  const [view, setView] = useState<"list" | "detail" | "new">("list");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(false);
  const [replyContent, setReplyContent] = useState("");

  const filteredPosts = selectedCategory
    ? posts.filter((p) => p.categoryId === selectedCategory)
    : posts;

  async function handleCreatePost(formData: FormData) {
    setLoading(true);
    try {
      const result = await createForumPost({
        categoryId: formData.get("categoryId") as string,
        authorId: userId,
        title: formData.get("title") as string,
        content: formData.get("content") as string,
      });
      const newPost: Post = {
        ...result,
        createdAt: result.createdAt.toISOString(),
        author: { id: userId, name: "You", role: userRole, image: null },
        category: categories.find((c) => c.id === result.categoryId)
          ? { id: result.categoryId, name: categories.find((c) => c.id === result.categoryId)!.name }
          : { id: result.categoryId, name: "General" },
        _count: { replies: 0 },
      };
      setPosts((prev) => [newPost, ...prev]);
      setView("list");
    } finally {
      setLoading(false);
    }
  }

  async function handleReply() {
    if (!replyContent.trim() || !selectedPost) return;
    setLoading(true);
    try {
      const result = await createForumReply({
        postId: selectedPost.id,
        authorId: userId,
        content: replyContent,
      });
      const newReply: Reply = {
        ...result,
        createdAt: result.createdAt.toISOString(),
        author: { id: userId, name: "You", role: userRole, image: null },
      };
      setSelectedPost((prev) =>
        prev ? { ...prev, replies: [...(prev.replies || []), newReply] } : prev
      );
      setPosts((prev) =>
        prev.map((p) =>
          p.id === selectedPost.id ? { ...p, _count: { replies: p._count.replies + 1 } } : p
        )
      );
      setReplyContent("");
    } finally {
      setLoading(false);
    }
  }

  async function handleViewPost(post: Post) {
    setLoading(true);
    try {
      const { getForumPost } = await import("@/lib/actions/forum");
      const full = await getForumPost(post.id);
      if (full) {
        setSelectedPost({
          ...full,
          createdAt: full.createdAt.toISOString(),
          author: full.author as Author,
          category: full.category,
          _count: { replies: full.replies.length },
          replies: full.replies.map((r) => ({
            ...r,
            createdAt: r.createdAt.toISOString(),
            author: r.author as Author,
          })),
        });
        setView("detail");
      }
    } finally {
      setLoading(false);
    }
  }

  if (view === "detail" && selectedPost) {
    return (
      <div>
        <button
          onClick={() => { setView("list"); setSelectedPost(null); }}
          className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back to Forum
        </button>

        <div className="rounded-2xl border border-primary/10 bg-white p-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-medium text-primary bg-primary/10 rounded-full px-2 py-0.5">
                  {selectedPost.category.name}
                </span>
                {selectedPost.isPinned && (
                  <span className="text-xs font-medium text-amber-700 bg-amber-100 rounded-full px-2 py-0.5">Pinned</span>
                )}
              </div>
              <h2 className="text-xl font-bold">{selectedPost.title}</h2>
            </div>
            <div className="text-xs text-muted-foreground text-right">
              <p>{selectedPost.views} views</p>
              <p>{timeAgo(selectedPost.createdAt)}</p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
              {selectedPost.author.name?.[0] || "?"}
            </div>
            <div>
              <p className="text-sm font-medium">{selectedPost.author.name}</p>
              <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${roleColors[selectedPost.author.role] || ""}`}>
                {selectedPost.author.role}
              </span>
            </div>
          </div>

          <div className="mt-4 text-sm leading-relaxed whitespace-pre-wrap">{selectedPost.content}</div>
        </div>

        {/* Replies */}
        <div className="mt-6 space-y-3">
          <h3 className="text-sm font-semibold text-muted-foreground">
            {selectedPost.replies?.length || 0} Replies
          </h3>

          {selectedPost.replies?.map((reply) => (
            <div key={reply.id} className="rounded-xl border border-primary/5 bg-white p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  {reply.author.name?.[0] || "?"}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{reply.author.name}</span>
                    <span className={`inline-flex items-center rounded-full px-1.5 py-0.5 text-[10px] font-medium ${roleColors[reply.author.role] || ""}`}>
                      {reply.author.role}
                    </span>
                    <span className="text-xs text-muted-foreground">{timeAgo(reply.createdAt)}</span>
                  </div>
                </div>
                {reply.authorId === userId && (
                  <button
                    onClick={async () => {
                      await deleteForumReply(reply.id);
                      setSelectedPost((prev) =>
                        prev ? { ...prev, replies: prev.replies?.filter((r) => r.id !== reply.id) } : prev
                      );
                    }}
                    className="text-xs text-muted-foreground hover:text-red-600"
                  >
                    Delete
                  </button>
                )}
              </div>
              <p className="mt-2 text-sm leading-relaxed whitespace-pre-wrap">{reply.content}</p>
            </div>
          ))}
        </div>

        {/* Reply Form */}
        {!selectedPost.isLocked && (
          <div className="mt-4 rounded-xl border border-primary/10 bg-white p-4">
            <textarea
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
              placeholder="Write a reply..."
              className="w-full rounded-lg border border-primary/20 p-3 text-sm min-h-[80px] focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <div className="mt-2 flex justify-end">
              <button
                onClick={handleReply}
                disabled={loading || !replyContent.trim()}
                className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
              >
                {loading ? "Posting..." : "Post Reply"}
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (view === "new") {
    return (
      <div>
        <button
          onClick={() => setView("list")}
          className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back to Forum
        </button>

        <div className="rounded-2xl border border-primary/10 bg-white p-6">
          <h2 className="text-lg font-bold mb-4">New Discussion</h2>
          <form action={handleCreatePost} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Category</label>
              <select name="categoryId" required className="mt-1 w-full rounded-lg border border-primary/20 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">Title</label>
              <input name="title" required className="mt-1 w-full rounded-lg border border-primary/20 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="What's on your mind?" />
            </div>
            <div>
              <label className="text-sm font-medium">Content</label>
              <textarea name="content" required className="mt-1 w-full rounded-lg border border-primary/20 p-3 text-sm min-h-[150px] focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="Share your thoughts, questions, or experiences..." />
            </div>
            <div className="flex gap-2">
              <button type="submit" disabled={loading} className="rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50">
                {loading ? "Posting..." : "Create Post"}
              </button>
              <button type="button" onClick={() => setView("list")} className="rounded-lg border border-primary/20 px-4 py-2.5 text-sm font-medium hover:bg-primary/5">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Community</h1>
          <p className="text-muted-foreground">Connect with other buyers and sellers</p>
        </div>
        <button
          onClick={() => setView("new")}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          New Discussion
        </button>
      </div>

      {/* Category Filter */}
      <div className="mb-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`rounded-xl border p-3 text-left transition ${
            !selectedCategory ? "border-primary bg-primary/5" : "border-primary/10 bg-white hover:border-primary/20"
          }`}
        >
          <p className="text-sm font-semibold">All Topics</p>
          <p className="text-xs text-muted-foreground">{posts.length} posts</p>
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`rounded-xl border p-3 text-left transition ${
              selectedCategory === cat.id ? "border-primary bg-primary/5" : "border-primary/10 bg-white hover:border-primary/20"
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d={categoryIcons[cat.name] || defaultIcon} />
              </svg>
              <p className="text-sm font-semibold truncate">{cat.name}</p>
            </div>
            <p className="text-xs text-muted-foreground">{cat._count.posts} posts</p>
          </button>
        ))}
      </div>

      {/* Post List */}
      <div className="space-y-3">
        {filteredPosts.length === 0 ? (
          <div className="rounded-xl border bg-card p-12 text-center">
            <p className="text-lg font-medium">No discussions yet</p>
            <p className="mt-1 text-sm text-muted-foreground">Be the first to start a conversation!</p>
            <button
              onClick={() => setView("new")}
              className="mt-4 inline-flex rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Start a Discussion
            </button>
          </div>
        ) : (
          filteredPosts.map((post) => (
            <button
              key={post.id}
              onClick={() => handleViewPost(post)}
              className="w-full rounded-2xl border border-primary/10 bg-white p-5 text-left transition hover:shadow-sm hover:border-primary/20"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-primary bg-primary/10 rounded-full px-2 py-0.5 shrink-0">
                      {post.category.name}
                    </span>
                    {post.isPinned && (
                      <span className="text-xs font-medium text-amber-700 bg-amber-100 rounded-full px-2 py-0.5 shrink-0">Pinned</span>
                    )}
                    {post.isLocked && (
                      <span className="text-xs font-medium text-gray-600 bg-gray-100 rounded-full px-2 py-0.5 shrink-0">Locked</span>
                    )}
                  </div>
                  <h3 className="text-base font-semibold truncate">{post.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{post.content}</p>
                </div>
                <div className="ml-4 shrink-0 text-right">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {post.views}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                      </svg>
                      {post._count.replies}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-[10px] font-semibold text-primary">
                  {post.author.name?.[0] || "?"}
                </div>
                <span className="text-xs font-medium">{post.author.name}</span>
                <span className={`inline-flex items-center rounded-full px-1.5 py-0.5 text-[10px] font-medium ${roleColors[post.author.role] || ""}`}>
                  {post.author.role}
                </span>
                <span className="text-xs text-muted-foreground">{timeAgo(post.createdAt)}</span>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
