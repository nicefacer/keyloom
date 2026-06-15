"use client";

import { useState } from "react";
import {
  createBlogPost,
  publishBlogPost,
  unpublishBlogPost,
  archiveBlogPost,
  deleteBlogPost,
  importStoryToBlog,
} from "@/lib/actions/blog";

type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  coverImage: string | null;
  category: string | null;
  tags: string[];
  storyId: string | null;
  canvaDesignId: string | null;
  status: string;
  views: number;
  publishedAt: string | null;
  createdAt: string;
  authorName: string;
};

type ImportableStory = {
  id: string;
  title: string;
  excerpt: string | null;
  userName: string;
  userRole: string;
};

type Tab = "posts" | "create" | "canva";

const statusColors: Record<string, string> = {
  DRAFT: "bg-gray-100 text-gray-600",
  PUBLISHED: "bg-emerald-50 text-emerald-600",
  ARCHIVED: "bg-amber-50 text-amber-600",
};

export function AdminBlogClient({
  adminId,
  posts,
  importableStories,
}: {
  adminId: string;
  posts: Post[];
  importableStories: ImportableStory[];
}) {
  const [tab, setTab] = useState<Tab>("posts");
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(false);

  // Create form
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [category, setCategory] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [canvaDesignId, setCanvaDesignId] = useState("");

  const filteredPosts =
    filter === "ALL" ? posts : posts.filter((p) => p.status === filter);

  async function handleCreatePost(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await createBlogPost({
        authorId: adminId,
        title,
        content,
        excerpt: excerpt || undefined,
        category: category || undefined,
        tags: tagsInput
          ? tagsInput.split(",").map((t) => t.trim())
          : undefined,
        canvaDesignId: canvaDesignId || undefined,
      });
      setTitle("");
      setContent("");
      setExcerpt("");
      setCategory("");
      setTagsInput("");
      setCanvaDesignId("");
      setTab("posts");
      window.location.reload();
    } finally {
      setLoading(false);
    }
  }

  async function handlePublish(postId: string) {
    setLoading(true);
    await publishBlogPost(postId);
    setLoading(false);
    window.location.reload();
  }

  async function handleUnpublish(postId: string) {
    setLoading(true);
    await unpublishBlogPost(postId);
    setLoading(false);
    window.location.reload();
  }

  async function handleArchive(postId: string) {
    setLoading(true);
    await archiveBlogPost(postId);
    setLoading(false);
    window.location.reload();
  }

  async function handleDelete(postId: string) {
    if (!confirm("Delete this blog post permanently?")) return;
    setLoading(true);
    await deleteBlogPost(postId);
    setLoading(false);
    window.location.reload();
  }

  async function handleImportStory(storyId: string) {
    setLoading(true);
    await importStoryToBlog(storyId, adminId);
    setLoading(false);
    window.location.reload();
  }

  const publishedCount = posts.filter((p) => p.status === "PUBLISHED").length;
  const draftCount = posts.filter((p) => p.status === "DRAFT").length;
  const totalViews = posts.reduce((sum, p) => sum + p.views, 0);

  return (
    <div>
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Blog Management
          </h1>
          <p className="text-muted-foreground">
            Create and manage blog posts, import testimonials from reviews
          </p>
        </div>
        <button
          onClick={() => setTab("create")}
          className="btn-primary rounded-xl px-4 py-2 text-sm"
        >
          + New Post
        </button>
      </div>

      {/* Stats */}
      <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-2xl border border-primary/10 bg-white p-4">
          <p className="text-sm text-muted-foreground">Total Posts</p>
          <p className="mt-1 text-2xl font-bold">{posts.length}</p>
        </div>
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
          <p className="text-sm text-emerald-700">Published</p>
          <p className="mt-1 text-2xl font-bold text-emerald-700">
            {publishedCount}
          </p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-4">
          <p className="text-sm text-muted-foreground">Drafts</p>
          <p className="mt-1 text-2xl font-bold">{draftCount}</p>
        </div>
        <div className="rounded-2xl border border-primary/10 bg-white p-4">
          <p className="text-sm text-muted-foreground">Total Views</p>
          <p className="mt-1 text-2xl font-bold">{totalViews}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-4 flex items-center gap-4">
        <div className="flex items-center gap-1 rounded-xl bg-primary/5 p-1">
          <button
            onClick={() => setTab("posts")}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
              tab === "posts"
                ? "bg-white text-primary shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            All Posts
          </button>
          <button
            onClick={() => setTab("create")}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
              tab === "create"
                ? "bg-white text-primary shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Create Post
          </button>
          <button
            onClick={() => setTab("canva")}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
              tab === "canva"
                ? "bg-white text-primary shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Canva Integration
          </button>
        </div>

        {tab === "posts" && (
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-xl border border-primary/10 bg-white px-3 py-2 text-sm outline-none focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
          >
            <option value="ALL">All Status</option>
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Published</option>
            <option value="ARCHIVED">Archived</option>
          </select>
        )}
      </div>

      {/* Posts Tab */}
      {tab === "posts" && (
        <div>
          {/* Import from Stories */}
          {importableStories.length > 0 && (
            <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-4">
              <h3 className="mb-2 text-sm font-semibold text-amber-800">
                Import from Success Stories ({importableStories.length} available)
              </h3>
              <div className="flex flex-wrap gap-2">
                {importableStories.map((story) => (
                  <button
                    key={story.id}
                    onClick={() => handleImportStory(story.id)}
                    disabled={loading}
                    className="rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-medium text-amber-800 hover:bg-amber-100 transition-colors disabled:opacity-50"
                  >
                    Import: &ldquo;{story.title}&rdquo; by {story.userName}
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredPosts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-primary/20 bg-primary/5 p-12 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold">No blog posts yet</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Create your first blog post or import from success stories.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredPosts.map((post) => (
                <div
                  key={post.id}
                  className="rounded-2xl border border-primary/10 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-base font-semibold">{post.title}</h3>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            statusColors[post.status] || ""
                          }`}
                        >
                          {post.status}
                        </span>
                        {post.storyId && (
                          <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-600">
                            From Story
                          </span>
                        )}
                        {post.canvaDesignId && (
                          <span className="rounded-full bg-purple-50 px-2.5 py-0.5 text-xs font-medium text-purple-600">
                            Canva
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {post.authorName} ·{" "}
                        {post.category || "Uncategorized"} ·{" "}
                        {post.views} views ·{" "}
                        {new Date(post.createdAt).toLocaleDateString()}
                      </p>
                      {post.excerpt && (
                        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                          {post.excerpt}
                        </p>
                      )}
                      {post.tags && post.tags.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {(post.tags as string[]).map((tag, i) => (
                            <span
                              key={i}
                              className="rounded-full bg-primary/5 px-2 py-0.5 text-xs text-muted-foreground"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      {post.status === "DRAFT" && (
                        <button
                          onClick={() => handlePublish(post.id)}
                          disabled={loading}
                          className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700 transition-colors"
                        >
                          Publish
                        </button>
                      )}
                      {post.status === "PUBLISHED" && (
                        <button
                          onClick={() => handleUnpublish(post.id)}
                          disabled={loading}
                          className="rounded-lg border border-primary/10 px-3 py-1.5 text-xs font-medium hover:bg-primary/5 transition-colors"
                        >
                          Unpublish
                        </button>
                      )}
                      {post.status !== "ARCHIVED" && (
                        <button
                          onClick={() => handleArchive(post.id)}
                          disabled={loading}
                          className="rounded-lg border border-amber-200 px-3 py-1.5 text-xs font-medium text-amber-700 hover:bg-amber-50 transition-colors"
                        >
                          Archive
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(post.id)}
                        disabled={loading}
                        className="rounded-lg p-1.5 text-red-500 hover:bg-red-50 transition-colors"
                      >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Create Post Tab */}
      {tab === "create" && (
        <form
          onSubmit={handleCreatePost}
          className="rounded-2xl border border-primary/10 bg-white p-6 shadow-sm"
        >
          <h2 className="mb-6 text-lg font-semibold">Create New Blog Post</h2>
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium">Title</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                placeholder="Enter blog post title..."
                className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium">
                Excerpt
              </label>
              <input
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Brief summary for blog listing..."
                className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium">
                Content
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                rows={12}
                placeholder="Write your blog post content here... (Markdown supported)"
                className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-primary/30 focus:ring-2 focus:ring-primary/20 font-mono"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm outline-none focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
                >
                  <option value="">Select category</option>
                  <option value="Success Stories">Success Stories</option>
                  <option value="Market Insights">Market Insights</option>
                  <option value="Investment Tips">Investment Tips</option>
                  <option value="Platform Updates">Platform Updates</option>
                  <option value="Seller Guides">Seller Guides</option>
                  <option value="Buyer Guides">Buyer Guides</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Tags (comma separated)
                </label>
                <input
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="e.g., investing, retirement, real-estate"
                  className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium">
                Canva Design ID (optional)
              </label>
              <input
                value={canvaDesignId}
                onChange={(e) => setCanvaDesignId(e.target.value)}
                placeholder="Paste your Canva design ID to embed graphics"
                className="w-full rounded-xl border border-primary/10 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary rounded-xl px-6 py-2.5 text-sm"
              >
                {loading ? "Saving..." : "Save as Draft"}
              </button>
              <button
                type="button"
                onClick={() => setTab("posts")}
                className="rounded-xl border border-primary/10 px-6 py-2.5 text-sm font-medium hover:bg-primary/5 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Canva Integration Tab */}
      {tab === "canva" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-primary/10 bg-gradient-to-r from-purple-50 to-pink-50 p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg">
                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-purple-900">
                  Canva Integration
                </h2>
                <p className="mt-2 text-sm text-purple-700">
                  Create beautiful blog graphics and thumbnails directly in Canva,
                  then link them to your blog posts. Use Canva&apos;s drag-and-drop
                  editor for professional visuals without a designer.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-primary/10 bg-white p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100">
                <span className="text-xl font-bold text-purple-600">1</span>
              </div>
              <h3 className="text-base font-semibold">Create in Canva</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Open Canva and design your blog post graphic, cover image, or
                infographic using their templates.
              </p>
              <a
                href="https://www.canva.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-purple-600 hover:text-purple-700"
              >
                Open Canva
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>

            <div className="rounded-2xl border border-primary/10 bg-white p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100">
                <span className="text-xl font-bold text-purple-600">2</span>
              </div>
              <h3 className="text-base font-semibold">Get Design ID</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Copy the design ID from the Canva URL. It looks like{" "}
                <code className="rounded bg-gray-100 px-1.5 py-0.5 text-xs">
                  DAFxxx...
                </code>
              </p>
            </div>

            <div className="rounded-2xl border border-primary/10 bg-white p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100">
                <span className="text-xl font-bold text-purple-600">3</span>
              </div>
              <h3 className="text-base font-semibold">Link to Post</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Paste the Canva Design ID when creating or editing a blog post.
                The design will be embedded automatically.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-primary/10 bg-white p-6">
            <h3 className="mb-4 text-base font-semibold">
              Blog Post Templates in Canva
            </h3>
            <div className="grid gap-3 md:grid-cols-2">
              {[
                {
                  name: "Success Story Feature",
                  desc: "Highlight a user's journey with quotes and metrics",
                },
                {
                  name: "Market Update",
                  desc: "Charts and insights for real estate trends",
                },
                {
                  name: "Investment Guide",
                  desc: "Step-by-step educational content with visuals",
                },
                {
                  name: "Platform Announcement",
                  desc: "New feature launches and updates",
                },
              ].map((tpl) => (
                <div
                  key={tpl.name}
                  className="rounded-xl border border-primary/10 p-4 hover:border-purple-200 hover:bg-purple-50/50 transition-colors"
                >
                  <p className="text-sm font-medium">{tpl.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {tpl.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
