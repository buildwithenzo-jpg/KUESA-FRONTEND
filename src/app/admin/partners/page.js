"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { Loader2, Trash2, Plus, X } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const emptyForm = {
  name: "",
  description: "",
  website: "",
  category: "corporate",
  published: true,
};

export default function AdminPartnersPage() {
  const { user, token, loading } = useAuth();
  const router = useRouter();

  const [partners, setPartners] = useState([]);
  const [fetching, setFetching] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [logo, setLogo] = useState(null);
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

  const loadPartners = async () => {
    setFetching(true);
    try {
      const res = await fetch(`${API_URL}/api/partners/admin/all`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setPartners(data.partners || []);
    } catch {
      // ignore
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (user?.role === "admin" && token) loadPartners();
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
      Object.entries(form).forEach(([key, value]) => data.append(key, value));
      if (logo) data.append("logo", logo);

      const res = await fetch(`${API_URL}/api/partners`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: data,
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.message || "Failed to create partner.");

      setForm(emptyForm);
      setLogo(null);
      setShowForm(false);
      loadPartners();
    } catch (err) {
      setError(err.message);
    } finally {
      setStatus("idle");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this partner? This cannot be undone.")) return;
    try {
      await fetch(`${API_URL}/api/partners/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      loadPartners();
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
                Manage Partners
              </h1>
              <p className="text-sm text-kuesa-text-secondary mt-1">
                Add and manage KUESA&apos;s partner organizations
              </p>
            </div>
            <button
              onClick={() => setShowForm((s) => !s)}
              className="flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-full bg-kuesa-green text-white hover:bg-kuesa-green-dark transition-colors"
            >
              {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              {showForm ? "Cancel" : "New partner"}
            </button>
          </div>

          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-6 md:p-8 mb-8 space-y-4"
            >
              <input
                type="text"
                name="name"
                placeholder="Partner name"
                value={form.name}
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
              <input
                type="url"
                name="website"
                placeholder="Website URL (optional)"
                value={form.website}
                onChange={handleChange}
                className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
              />
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full bg-kuesa-green-light text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
              >
                <option value="corporate">Corporate</option>
                <option value="academic">Academic</option>
                <option value="media">Media</option>
                <option value="other">Other</option>
              </select>

              <label className="flex items-center justify-between gap-3 bg-kuesa-green-light rounded-lg px-4 py-3 cursor-pointer">
                <span className="text-sm text-kuesa-text-secondary">
                  {logo ? logo.name : "Upload logo (optional)"}
                </span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/jpg,image/webp,image/svg+xml"
                  onChange={(e) => setLogo(e.target.files?.[0] || null)}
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
                {status === "submitting" ? "Adding..." : "Add partner"}
              </button>
            </form>
          )}

          <div className="bg-white rounded-2xl overflow-hidden">
            {fetching ? (
              <div className="p-8 flex justify-center">
                <Loader2 className="w-5 h-5 text-kuesa-green animate-spin" />
              </div>
            ) : partners.length === 0 ? (
              <div className="p-8 text-center text-sm text-kuesa-text-secondary">
                No partners yet.
              </div>
            ) : (
              <div className="divide-y divide-black/5">
                {partners.map((p) => (
                  <div key={p._id} className="flex items-center justify-between p-5 gap-4">
                    <div className="min-w-0">
                      <div className="font-medium text-kuesa-text truncate">{p.name}</div>
                      <div className="text-xs text-kuesa-text-secondary mt-0.5 capitalize">
                        {p.published ? "Published" : "Draft"} · {p.category}
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(p._id)}
                      className="text-red-500 hover:text-red-700 shrink-0"
                      aria-label="Delete partner"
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
