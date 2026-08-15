"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { GoogleLogin } from "@react-oauth/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { Loader2 } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();

  const isGoogleFlow = searchParams.get("google") === "1";
  const [googleProfile, setGoogleProfile] = useState(null);

  const [memberType, setMemberType] = useState("student");
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    kuesaNumber: "",
    password: "",
    graduationYear: "",
    currentOccupation: "",
    currentEmployer: "",
  });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isGoogleFlow) {
      const stored = sessionStorage.getItem("kuesa_google_profile");
      if (stored) {
        const profile = JSON.parse(stored);
        setGoogleProfile(profile);
        setForm((p) => ({ ...p, fullName: profile.fullName, email: profile.email }));
      }
    }
  }, [isGoogleFlow]);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const goToDashboard = (user) => {
    router.push(user.memberType === "alumni" ? "/alumni-dashboard" : "/member-dashboard");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    try {
      if (isGoogleFlow && googleProfile) {
        if (memberType === "alumni" && !form.graduationYear) {
          throw new Error("Please provide your graduation year.");
        }

        const res = await fetch(`${API_URL}/api/auth/google/complete`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            kuesaNumber: form.kuesaNumber,
            email: googleProfile.email,
            fullName: googleProfile.fullName,
            googleId: googleProfile.googleId,
            avatar: googleProfile.avatar,
            memberType,
            graduationYear: form.graduationYear,
            currentOccupation: form.currentOccupation,
            currentEmployer: form.currentEmployer,
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Registration failed.");
        sessionStorage.removeItem("kuesa_google_profile");
        login(data.token, data.user);
        goToDashboard(data.user);
        return;
      }

      if (form.password.length < 8) {
        throw new Error("Password must be at least 8 characters.");
      }
      if (memberType === "alumni" && !form.graduationYear) {
        throw new Error("Please provide your graduation year.");
      }

      const res = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, memberType }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Registration failed.");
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
        setGoogleProfile(data.googleProfile);
        setForm((p) => ({
          ...p,
          fullName: data.googleProfile.fullName,
          email: data.googleProfile.email,
        }));
        router.push("/signup?google=1");
        setStatus("idle");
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
    <div className="bg-white rounded-2xl p-8 md:p-10">
      <h1 className="text-2xl font-semibold text-kuesa-text mb-2">
        {isGoogleFlow ? "One last step" : "Create your account"}
      </h1>
      <p className="text-sm text-kuesa-text-secondary mb-8">
        {isGoogleFlow
          ? "We just need a bit more information to finish setting up your account."
          : "Sign up with your KUESA number, or continue with Google."}
      </p>

      {/* Member type toggle */}
      <div className="flex gap-2 mb-6">
        <button
          type="button"
          onClick={() => setMemberType("student")}
          className={`flex-1 text-sm font-medium px-4 py-2.5 rounded-full transition-colors ${
            memberType === "student"
              ? "bg-kuesa-green text-white"
              : "bg-kuesa-green-light text-kuesa-text-secondary hover:bg-kuesa-green-light/70"
          }`}
        >
          Current student
        </button>
        <button
          type="button"
          onClick={() => setMemberType("alumni")}
          className={`flex-1 text-sm font-medium px-4 py-2.5 rounded-full transition-colors ${
            memberType === "alumni"
              ? "bg-kuesa-green text-white"
              : "bg-kuesa-green-light text-kuesa-text-secondary hover:bg-kuesa-green-light/70"
          }`}
        >
          Alumnus
        </button>
      </div>

      {!isGoogleFlow && (
        <>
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
        </>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {!isGoogleFlow && (
          <>
            <input
              type="text"
              name="fullName"
              placeholder="Full name"
              value={form.fullName}
              onChange={handleChange}
              required
              className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
            />
            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
            />
          </>
        )}

        {isGoogleFlow && googleProfile && (
          <div className="bg-kuesa-green-light rounded-lg px-4 py-3 text-sm text-kuesa-text">
            Signing up as <span className="font-medium">{googleProfile.fullName}</span>
            <br />
            <span className="text-kuesa-text-secondary">{googleProfile.email}</span>
          </div>
        )}

        <input
          type="text"
          name="kuesaNumber"
          placeholder="KUESA number (e.g. KUESA-2025-10279)"
          value={form.kuesaNumber}
          onChange={handleChange}
          required
          className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
        />

        {memberType === "alumni" && (
          <>
            <input
              type="number"
              name="graduationYear"
              placeholder="Graduation year (e.g. 2023)"
              value={form.graduationYear}
              onChange={handleChange}
              required
              min="1990"
              max="2035"
              className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
            />
            <input
              type="text"
              name="currentOccupation"
              placeholder="Current occupation (optional)"
              value={form.currentOccupation}
              onChange={handleChange}
              className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
            />
            <input
              type="text"
              name="currentEmployer"
              placeholder="Current employer (optional)"
              value={form.currentEmployer}
              onChange={handleChange}
              className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
            />
          </>
        )}

        {!isGoogleFlow && (
          <input
            type="password"
            name="password"
            placeholder="Password (min. 8 characters)"
            value={form.password}
            onChange={handleChange}
            required
            minLength={8}
            className="w-full bg-kuesa-green-light placeholder-kuesa-text-secondary text-sm rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-kuesa-green"
          />
        )}

        {error && <div className="text-sm text-red-600">{error}</div>}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full text-sm font-medium px-5 py-3 rounded-full bg-kuesa-green text-white hover:bg-kuesa-green-dark transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {status === "submitting" && <Loader2 className="w-4 h-4 animate-spin" />}
          {status === "submitting" ? "Creating account..." : "Create account"}
        </button>
      </form>

      {!isGoogleFlow && (
        <p className="text-sm text-kuesa-text-secondary text-center mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-kuesa-green-dark font-medium hover:underline">
            Sign in
          </Link>
        </p>
      )}
    </div>
  );
}

export default function SignupPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-kuesa-green-light">
        <div className="max-w-md mx-auto px-5 py-16 md:py-24">
          <Suspense fallback={null}>
            <SignupForm />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
}
