"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { Loader2, Trash2, Plus, X } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const emptyForm = {
  title: "",
  theme: "",
  description: "",
  speakerName: "",
  speakerTitle: "",
  partnerOrg: "",
  eventDate: "",
  startTime: "",
  endTime: "",
  location: "",
  meetingLink: "",
  published: true,
};

export default function AdminEventsPage() {
  const { user, token, loading } = useAuth();
  const router = useRouter();

  const [events, setEvents] = useState([]);
  const [fetching, setFetching] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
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

  const loadEvents = async () => {
    setFetching(true);
    try {
      const res = await fetch(`${API_URL}/api/events/admin/all`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setEvents(data.events || []);
    } catch {
      // ignore
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (user?.role === "admin" && token) loadEvents();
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
      if (coverImage) data.append("coverImage", coverImage);

      const res = await fetch(`${API_URL}/api/events`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: data,
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.message || "Failed to create event.");

      setForm(emptyForm);
      setCoverImage(null);
      setShowForm(false);
      loadEvents();
    } catch (err) {
      setError(err.message);
    } finally {
      setStatus("idle");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this event? This cannot be undone.")) return;
    try {
      await fetch(`${API_URL}/api/events/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      loadEvents();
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
                Manage Events
              </h1>
              <p className="text-sm text-kuesa-text-secondary mt-1">
                Create and manage KUESA events
              </p>
            </div>
            <button
              onClick={() => setShowForm((s) => !s)}
              className="flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-full bg-kuesa-green text-white hover:bg-kuesa-green-dark transition-colors"
            >
              {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              {showForm ? "Cancel" : "New event"}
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
                placeholder="Event title"
                value={form.title}
                onChange={handleChange}
                required
                className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
              />
              <input
                type="text"
                name="theme"
                placeholder="Theme / tagline (optional)"
                value={form.theme}
                onChange={handleChange}
                className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
              />
              <textarea
                name="description"
                placeholder="Full event description"
                value={form.description}
                onChange={handleChange}
                required
                rows={6}
                className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green resize-none"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="speakerName"
                  placeholder="Speaker name (optional)"
                  value={form.speakerName}
                  onChange={handleChange}
                  className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
                />
                <input
                  type="text"
                  name="speakerTitle"
                  placeholder="Speaker title (optional)"
                  value={form.speakerTitle}
                  onChange={handleChange}
                  className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
                />
              </div>

              <input
                type="text"
                name="partnerOrg"
                placeholder="Partner organization (optional)"
                value={form.partnerOrg}
                onChange={handleChange}
                className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs text-kuesa-text-secondary mb-1 block">
                    Event date
                  </label>
                  <input
                    type="date"
                    name="eventDate"
                    value={form.eventDate}
                    onChange={handleChange}
                    required
                    className="w-full bg-kuesa-green-light text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
                  />
                </div>
                <input
                  type="text"
                  name="startTime"
                  placeholder="Start time (e.g. 7:00 PM)"
                  value={form.startTime}
                  onChange={handleChange}
                  className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green self-end"
                />
                <input
                  type="text"
                  name="endTime"
                  placeholder="End time (e.g. 8:30 PM)"
                  value={form.endTime}
                  onChange={handleChange}
                  className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green self-end"
                />
              </div>

              <input
                type="text"
                name="location"
                placeholder="Location (e.g. Google Meet, KU Main Campus)"
                value={form.location}
                onChange={handleChange}
                className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
              />
              <input
                type="url"
                name="meetingLink"
                placeholder="Meeting link (optional, e.g. Google Meet URL)"
                value={form.meetingLink}
                onChange={handleChange}
                className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
              />

              <label className="flex items-center justify-between gap-3 bg-kuesa-green-light rounded-lg px-4 py-3 cursor-pointer">
                <span className="text-sm text-kuesa-text-secondary">
                  {coverImage ? coverImage.name : "Upload cover image / poster (optional)"}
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
                {status === "submitting" ? "Publishing..." : "Publish event"}
              </button>
            </form>
          )}

          <div className="bg-white rounded-2xl overflow-hidden">
            {fetching ? (
              <div className="p-8 flex justify-center">
                <Loader2 className="w-5 h-5 text-kuesa-green animate-spin" />
              </div>
            ) : events.length === 0 ? (
              <div className="p-8 text-center text-sm text-kuesa-text-secondary">
                No events yet.
              </div>
            ) : (
              <div className="divide-y divide-black/5">
                {events.map((ev) => (
                  <div key={ev._id} className="flex items-center justify-between p-5 gap-4">
                    <div className="min-w-0">
                      <div className="font-medium text-kuesa-text truncate">{ev.title}</div>
                      <div className="text-xs text-kuesa-text-secondary mt-0.5">
                        {ev.published ? "Published" : "Draft"} ·{" "}
                        {new Date(ev.eventDate).toLocaleDateString()}
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(ev._id)}
                      className="text-red-500 hover:text-red-700 shrink-0"
                      aria-label="Delete event"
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
