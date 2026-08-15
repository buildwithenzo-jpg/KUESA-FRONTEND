"use client";

import { useState } from "react";
import { Upload, CheckCircle2, Loader2 } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function MembershipRegister() {
  const [tab, setTab] = useState("first-time");
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    registrationNumber: "",
    mpesaCode: "",
  });
  const [screenshot, setScreenshot] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const data = new FormData();
      data.append("membershipType", tab);
      data.append("fullName", form.fullName);
      data.append("email", form.email);
      data.append("phone", form.phone);
      data.append("registrationNumber", form.registrationNumber);
      data.append("mpesaCode", form.mpesaCode);
      if (screenshot) data.append("screenshot", screenshot);

      const res = await fetch(`${API_URL}/api/registrations`, {
        method: "POST",
        body: data,
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Something went wrong.");
      }

      setStatus("success");
      setForm({ fullName: "", email: "", phone: "", registrationNumber: "", mpesaCode: "" });
      setScreenshot(null);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message || "Something went wrong. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-white/10 rounded-xl p-8 text-center">
        <CheckCircle2 className="w-10 h-10 text-kuesa-green mx-auto mb-3" strokeWidth={1.5} />
        <div className="font-medium mb-1">Submission received</div>
        <p className="text-sm text-white/70 max-w-sm mx-auto mb-5">
          We&apos;ll verify your M-Pesa payment and confirm your membership
          shortly.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="text-sm font-medium px-5 py-2.5 rounded-full bg-kuesa-green text-white hover:bg-kuesa-green-dark transition-colors"
        >
          Submit another
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          type="button"
          onClick={() => setTab("first-time")}
          className={`flex-1 text-sm font-medium px-4 py-2.5 rounded-full transition-colors ${
            tab === "first-time"
              ? "bg-kuesa-green text-white"
              : "bg-white/10 text-white/70 hover:bg-white/20"
          }`}
        >
          Register as first-time member
        </button>
        <button
          type="button"
          onClick={() => setTab("renewal")}
          className={`flex-1 text-sm font-medium px-4 py-2.5 rounded-full transition-colors ${
            tab === "renewal"
              ? "bg-kuesa-green text-white"
              : "bg-white/10 text-white/70 hover:bg-white/20"
          }`}
        >
          Renew your membership
        </button>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          name="fullName"
          placeholder="Full name"
          value={form.fullName}
          onChange={handleChange}
          required
          className="bg-white/10 placeholder-white/40 text-white text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
        />
        <input
          type="text"
          name="registrationNumber"
          placeholder="KU registration number (optional)"
          value={form.registrationNumber}
          onChange={handleChange}
          className="bg-white/10 placeholder-white/40 text-white text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
        />
        <input
          type="email"
          name="email"
          placeholder="Email address"
          value={form.email}
          onChange={handleChange}
          required
          className="bg-white/10 placeholder-white/40 text-white text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone number"
          value={form.phone}
          onChange={handleChange}
          required
          className="bg-white/10 placeholder-white/40 text-white text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
        />
        <input
          type="text"
          name="mpesaCode"
          placeholder="M-Pesa transaction code"
          value={form.mpesaCode}
          onChange={handleChange}
          required
          className="bg-white/10 placeholder-white/40 text-white text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green md:col-span-2"
        />

        <label className="md:col-span-2 flex items-center justify-between gap-3 bg-white/10 rounded-lg px-4 py-3 cursor-pointer hover:bg-white/15 transition-colors">
          <span className="text-sm text-white/70 flex items-center gap-2">
            <Upload className="w-4 h-4" strokeWidth={1.75} />
            {screenshot ? screenshot.name : "Upload M-Pesa confirmation screenshot"}
          </span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/jpg,image/webp"
            onChange={(e) => setScreenshot(e.target.files?.[0] || null)}
            className="hidden"
          />
        </label>

        {status === "error" && (
          <div className="md:col-span-2 text-sm text-red-300">{errorMsg}</div>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="md:col-span-2 mt-2 text-sm font-medium px-5 py-3 rounded-full bg-kuesa-green text-white hover:bg-kuesa-green-dark transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {status === "submitting" && <Loader2 className="w-4 h-4 animate-spin" />}
          {status === "submitting"
            ? "Submitting..."
            : tab === "first-time"
            ? "Submit registration"
            : "Submit renewal"}
        </button>
      </form>
    </div>
  );
}
