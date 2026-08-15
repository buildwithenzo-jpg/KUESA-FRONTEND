"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircle2, Loader2, Handshake, Megaphone, Users, GraduationCap } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const reasons = [
  {
    icon: GraduationCap,
    title: "Access top talent",
    description: "Connect with motivated Kenyatta University economics and finance students.",
  },
  {
    icon: Megaphone,
    title: "Brand visibility",
    description: "Reach our members through events, our website, and social media channels.",
  },
  {
    icon: Users,
    title: "Career pipeline",
    description: "Source interns and future employees directly from our membership.",
  },
  {
    icon: Handshake,
    title: "Community impact",
    description: "Support the next generation of economic leaders in Kenya.",
  },
];

export default function PartnerWithUsPage() {
  const [form, setForm] = useState({
    organizationName: "",
    contactName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/contact/partner`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Something went wrong.");
      setStatus("success");
      setForm({ organizationName: "", contactName: "", email: "", phone: "", message: "" });
    } catch (err) {
      setError(err.message);
      setStatus("idle");
    }
  };

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="bg-kuesa-green-light">
          <div className="max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-20">
            <span className="inline-block text-xs font-medium text-kuesa-green-dark bg-white px-3 py-1.5 rounded-full mb-4">
              Partner With Us
            </span>
            <h1 className="text-3xl md:text-4xl font-semibold text-kuesa-text mb-4 max-w-2xl">
              Partner with KUESA
            </h1>
            <p className="text-base text-kuesa-text-secondary leading-relaxed max-w-2xl">
              We work with organizations that want to support and engage with
              the next generation of economics and finance leaders at
              Kenyatta University.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-xl font-semibold text-kuesa-text mb-6">
                Why partner with KUESA
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {reasons.map((reason) => {
                  const Icon = reason.icon;
                  return (
                    <div key={reason.title} className="rounded-2xl border border-black/5 p-5">
                      <div className="w-10 h-10 rounded-xl bg-kuesa-green-light flex items-center justify-center mb-3">
                        <Icon className="w-5 h-5 text-kuesa-green-dark" strokeWidth={1.75} />
                      </div>
                      <div className="font-medium text-kuesa-text text-sm mb-1">
                        {reason.title}
                      </div>
                      <p className="text-xs text-kuesa-text-secondary leading-relaxed">
                        {reason.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-kuesa-green-light rounded-2xl p-6 md:p-8">
              {status === "success" ? (
                <div className="text-center py-8">
                  <CheckCircle2 className="w-10 h-10 text-kuesa-green mx-auto mb-3" strokeWidth={1.5} />
                  <div className="font-medium text-kuesa-text mb-1">Inquiry sent</div>
                  <p className="text-sm text-kuesa-text-secondary max-w-sm mx-auto mb-5">
                    Thanks for reaching out — our Linkages team will be in
                    touch soon.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="text-sm font-medium px-5 py-2.5 rounded-full bg-kuesa-green text-white hover:bg-kuesa-green-dark transition-colors"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="organizationName"
                    placeholder="Organization name"
                    value={form.organizationName}
                    onChange={handleChange}
                    required
                    className="w-full bg-white placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
                  />
                  <input
                    type="text"
                    name="contactName"
                    placeholder="Contact person"
                    value={form.contactName}
                    onChange={handleChange}
                    required
                    className="w-full bg-white placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email address"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-white placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone number (optional)"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full bg-white placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
                  />
                  <textarea
                    name="message"
                    placeholder="Tell us about the partnership you have in mind"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full bg-white placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green resize-none"
                  />

                  {error && <div className="text-sm text-red-600">{error}</div>}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full text-sm font-medium px-5 py-3 rounded-full bg-kuesa-green text-white hover:bg-kuesa-green-dark transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                  >
                    {status === "submitting" && <Loader2 className="w-4 h-4 animate-spin" />}
                    {status === "submitting" ? "Sending..." : "Send inquiry"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
