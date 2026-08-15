"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { Loader2, Trash2, Plus, X } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function AdminNewsPage() {
  const { user, token, loading } = useAuth();
  const router = useRouter();

  const [articles, setArticles] = useState([]);
  const [fetching, setFetching] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: "",
    summary: "",
    content: "",
    authorName: "KUESA",
    published: true,
  });
  const [coverImage, setCoverImage] = useState(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.push("/login");
      return;
    }
    if (user.role !== "admin") {
      router.push("/");
    }
  }, [loading, user, router]);

  const loadArticles = async () => {
    setFetching(true);
    try {
      const res = await fetch(`${API_URL}/api/news/admin/all`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setArticles(data.articles || []);
    } catch {
      // ignore
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (user?.role === "admin" && token) loadArticles();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, token]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({ ...p, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setError("");
    try {
      const data = new FormData();
      data.append("title", form.title);
      data.append("summary", form.summary);
      data.append("content", form.content);
      data.append("authorName", form.authorName);
      data.append("published", form.published);
      if (coverImage) data.append("coverImage", coverImage);

      const res = await fetch(`${API_URL}/api/news`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: data,
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.message || "Failed to create article.");

      setForm({ title: "", summary: "", content: "", authorName: "KUESA", published: true });
      setCoverImage(null);
      setShowForm(false);
      loadArticles();
    } catch (err) {
      setError(err.message);
    } finally {
      setStatus("idle");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this article? This cannot be undone.")) return;
    try {
      await fetch(`${API_URL}/api/news/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      loadArticles();
    } catch {
      // ignore
    }
  };

  if (loading || !user || user.role !== "admin") {
    return (
      <>
        <Navbar />
        <main className="flex-1 flex items-center justify-center py-32">
          <Loader2 className="w-6 h-6 text-kuesa-green animate-spin" />
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-kuesa-green-light">
        <div className="max-w-4xl mx-auto px-5 py-14 md:py-20">
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-semibold text-kuesa-text">
                Manage News
              </h1>
              <p className="text-sm text-kuesa-text-secondary mt-1">
                Create and manage News & Updates articles
              </p>
            </div>
            <button
              onClick={() => setShowForm((s) => !s)}
              className="flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-full bg-kuesa-green text-white hover:bg-kuesa-green-dark transition-colors"
            >
              {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              {showForm ? "Cancel" : "New article"}
            </button>
          </div>

          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-6 md:p-8 mb-8 space-y-4"
            >
              <input
                type="text"
                name="title"
                placeholder="Article title"
                value={form.title}
                onChange={handleChange}
                required
                className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
              />
              <textarea
                name="summary"
                placeholder="Short summary (shown in article cards)"
                value={form.summary}
                onChange={handleChange}
                required
                rows={2}
                className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green resize-none"
              />
              <textarea
                name="content"
                placeholder="Full article content"
                value={form.content}
                onChange={handleChange}
                required
                rows={8}
                className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green resize-none"
              />
              <input
                type="text"
                name="authorName"
                placeholder="Author name"
                value={form.authorName}
                onChange={handleChange}
                className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
              />

              <label className="flex items-center justify-between gap-3 bg-kuesa-green-light rounded-lg px-4 py-3 cursor-pointer">
                <span className="text-sm text-kuesa-text-secondary">
                  {coverImage ? coverImage.name : "Upload cover image (optional)"}
                </span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/jpg,image/webp"
                  onChange={(e) => setCoverImage(e.target.files?.[0] || null)}
                  className="hidden"
                />
              </label>

              <label className="flex items-center gap-2 text-sm text-kuesa-text">
                <input
                  type="checkbox"
                  name="published"
                  checked={form.published}
                  onChange={handleChange}
                  className="rounded"
                />
                Publish immediately
              </label>

              {error && <div className="text-sm text-red-600">{error}</div>}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="text-sm font-medium px-5 py-3 rounded-full bg-kuesa-green text-white hover:bg-kuesa-green-dark transition-colors disabled:opacity-60 flex items-center gap-2"
              >
                {status === "submitting" && <Loader2 className="w-4 h-4 animate-spin" />}
                {status === "submitting" ? "Publishing..." : "Publish article"}
              </button>
            </form>
          )}

          <div className="bg-white rounded-2xl overflow-hidden">
            {fetching ? (
              <div className="p-8 flex justify-center">
                <Loader2 className="w-5 h-5 text-kuesa-green animate-spin" />
              </div>
            ) : articles.length === 0 ? (
              <div className="p-8 text-center text-sm text-kuesa-text-secondary">
                No articles yet.
              </div>
            ) : (
              <div className="divide-y divide-black/5">
                {articles.map((a) => (
                  <div key={a._id} className="flex items-center justify-between p-5 gap-4">
                    <div className="min-w-0">
                      <div className="font-medium text-kuesa-text truncate">{a.title}</div>
                      <div className="text-xs text-kuesa-text-secondary mt-0.5">
                        {a.published ? "Published" : "Draft"} ·{" "}
                        {new Date(a.publishedAt).toLocaleDateString()}
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(a._id)}
                      className="text-red-500 hover:text-red-700 shrink-0"
                      aria-label="Delete article"
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
