"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { Loader2, Trash2, Plus, X, Upload } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const emptyForm = {
  title: "",
  description: "",
  category: "research",
  published: true,
};

export default function AdminResourcesPage() {
  const { user, token, loading } = useAuth();
  const router = useRouter();

  const [resources, setResources] = useState([]);
  const [fetching, setFetching] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState(null);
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

  const loadResources = async () => {
    setFetching(true);
    try {
      const res = await fetch(`${API_URL}/api/resources/admin/all`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setResources(data.resources || []);
    } catch {
      // ignore
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (user?.role === "admin" && token) loadResources();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, token]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({ ...p, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError("Please choose a file to upload.");
      return;
    }
    setStatus("submitting");
    setError("");
    try {
      const data = new FormData();
      Object.entries(form).forEach(([key, value]) => data.append(key, value));
      data.append("file", file);

      const res = await fetch(`${API_URL}/api/resources`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: data,
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.message || "Failed to upload resource.");

      setForm(emptyForm);
      setFile(null);
      setShowForm(false);
      loadResources();
    } catch (err) {
      setError(err.message);
    } finally {
      setStatus("idle");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this resource? This cannot be undone.")) return;
    try {
      await fetch(`${API_URL}/api/resources/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      loadResources();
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
                Manage Resources
              </h1>
              <p className="text-sm text-kuesa-text-secondary mt-1">
                Upload research papers, CSR reports, and other documents
              </p>
            </div>
            <button
              onClick={() => setShowForm((s) => !s)}
              className="flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-full bg-kuesa-green text-white hover:bg-kuesa-green-dark transition-colors"
            >
              {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              {showForm ? "Cancel" : "New resource"}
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
                placeholder="Resource title"
                value={form.title}
                onChange={handleChange}
                required
                className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
              />
              <textarea
                name="description"
                placeholder="Short description (optional)"
                value={form.description}
                onChange={handleChange}
                rows={2}
                className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green resize-none"
              />
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full bg-kuesa-green-light text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
              >
                <option value="research">Research</option>
                <option value="csr">CSR</option>
                <option value="report">Report</option>
                <option value="guide">Guide</option>
                <option value="other">Other</option>
              </select>

              <label className="flex items-center justify-between gap-3 bg-kuesa-green-light rounded-lg px-4 py-3 cursor-pointer">
                <span className="text-sm text-kuesa-text-secondary flex items-center gap-2">
                  <Upload className="w-4 h-4" strokeWidth={1.75} />
                  {file ? file.name : "Choose a file (PDF, Word, Excel, PowerPoint, CSV)"}
                </span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.csv"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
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
                {status === "submitting" ? "Uploading..." : "Upload resource"}
              </button>
            </form>
          )}

          <div className="bg-white rounded-2xl overflow-hidden">
            {fetching ? (
              <div className="p-8 flex justify-center">
                <Loader2 className="w-5 h-5 text-kuesa-green animate-spin" />
              </div>
            ) : resources.length === 0 ? (
              <div className="p-8 text-center text-sm text-kuesa-text-secondary">
                No resources yet.
              </div>
            ) : (
              <div className="divide-y divide-black/5">
                {resources.map((r) => (
                  <div key={r._id} className="flex items-center justify-between p-5 gap-4">
                    <div className="min-w-0">
                      <div className="font-medium text-kuesa-text truncate">{r.title}</div>
                      <div className="text-xs text-kuesa-text-secondary mt-0.5 capitalize">
                        {r.published ? "Published" : "Draft"} · {r.category} ·{" "}
                        {r.fileType?.toUpperCase()}
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(r._id)}
                      className="text-red-500 hover:text-red-700 shrink-0"
                      aria-label="Delete resource"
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
