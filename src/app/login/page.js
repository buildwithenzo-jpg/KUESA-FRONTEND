"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { GoogleLogin } from "@react-oauth/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { Loader2 } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [form, setForm] = useState({ kuesaNumber: "", password: "" });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const goToDashboard = (user) => {
    router.push(user.memberType === "alumni" ? "/alumni-dashboard" : "/member-dashboard");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed.");
      login(data.token, data.user);
      goToDashboard(data.user);
    } catch (err) {
      setError(err.message);
      setStatus("idle");
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    setStatus("submitting");
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/auth/google`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential: credentialResponse.credential }),
      });
      const data = await res.json();

      if (res.status === 202 && data.needsKuesaNumber) {
        sessionStorage.setItem("kuesa_google_profile", JSON.stringify(data.googleProfile));
        router.push("/signup?google=1");
        return;
      }

      if (!res.ok) throw new Error(data.message || "Google sign-in failed.");
      login(data.token, data.user);
      goToDashboard(data.user);
    } catch (err) {
      setError(err.message);
      setStatus("idle");
    }
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-kuesa-green-light">
        <div className="max-w-md mx-auto px-5 py-16 md:py-24">
          <div className="bg-white rounded-2xl p-8 md:p-10">
            <h1 className="text-2xl font-semibold text-kuesa-text mb-2">Member login</h1>
            <p className="text-sm text-kuesa-text-secondary mb-8">
              Sign in with your KUESA number and password.
            </p>

            <div className="mb-6">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => setError("Google sign-in failed.")}
                width="336"
              />
            </div>

            <div className="flex items-center gap-3 mb-6">
              <div className="h-px bg-black/10 flex-1" />
              <span className="text-xs text-kuesa-text-secondary">or</span>
              <div className="h-px bg-black/10 flex-1" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="kuesaNumber"
                placeholder="KUESA number (e.g. KUESA-2025-10279)"
                value={form.kuesaNumber}
                onChange={handleChange}
                required
                className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                required
                className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
              />

              {error && <div className="text-sm text-red-600">{error}</div>}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full text-sm font-medium px-5 py-3 rounded-full bg-kuesa-green text-white hover:bg-kuesa-green-dark transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {status === "submitting" && <Loader2 className="w-4 h-4 animate-spin" />}
                {status === "submitting" ? "Signing in..." : "Sign in"}
              </button>
            </form>

            <p className="text-sm text-kuesa-text-secondary text-center mt-6">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="text-kuesa-green-dark font-medium hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
