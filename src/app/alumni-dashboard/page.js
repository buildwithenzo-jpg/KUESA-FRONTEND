"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import {
  Hash,
  Mail,
  ShieldCheck,
  LogOut,
  Loader2,
  GraduationCap,
  Briefcase,
  Building2,
} from "lucide-react";

const statusStyles = {
  active: "bg-kuesa-green-light text-kuesa-green-dark",
  pending: "bg-amber-100 text-amber-700",
  expired: "bg-red-100 text-red-700",
};

export default function AlumniDashboardPage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.push("/login");
      return;
    }
    // A student account landing here gets redirected to the right dashboard
    if (user.memberType !== "alumni") {
      router.push("/member-dashboard");
    }
  }, [loading, user, router]);

  if (loading || !user || user.memberType !== "alumni") {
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

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-kuesa-green-light">
        <div className="max-w-4xl mx-auto px-5 py-14 md:py-20">
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-semibold text-kuesa-text">
                Welcome back, {user.fullName?.split(" ")[0]}
              </h1>
              <p className="text-sm text-kuesa-text-secondary mt-1">
                Your KUESA alumni dashboard
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-full border border-kuesa-text/20 text-kuesa-text hover:bg-white transition-colors"
            >
              <LogOut className="w-4 h-4" strokeWidth={1.75} />
              Log out
            </button>
          </div>

          <div className="bg-white rounded-2xl p-6 md:p-8 mb-6">
            <div className="flex items-center gap-4 mb-6">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.fullName}
                  className="w-16 h-16 rounded-full object-cover"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-kuesa-green-light flex items-center justify-center text-kuesa-green-dark font-semibold text-xl">
                  {user.fullName?.[0]}
                </div>
              )}
              <div>
                <div className="font-medium text-kuesa-text text-lg">{user.fullName}</div>
                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  <span
                    className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full ${
                      statusStyles[user.membershipStatus] || statusStyles.pending
                    }`}
                  >
                    {user.membershipStatus === "active"
                      ? "Active alumni member"
                      : user.membershipStatus === "expired"
                      ? "Membership expired"
                      : "Registration pending verification"}
                  </span>
                  {user.graduationYear && (
                    <span className="inline-block text-xs font-medium px-2.5 py-1 rounded-full bg-kuesa-text/5 text-kuesa-text">
                      Class of {user.graduationYear}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 bg-kuesa-green-light rounded-xl p-4">
                <Hash className="w-4 h-4 text-kuesa-green-dark shrink-0" strokeWidth={1.75} />
                <div>
                  <div className="text-xs text-kuesa-text-secondary">KUESA Number</div>
                  <div className="text-sm font-medium text-kuesa-text">{user.kuesaNumber}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-kuesa-green-light rounded-xl p-4">
                <Mail className="w-4 h-4 text-kuesa-green-dark shrink-0" strokeWidth={1.75} />
                <div>
                  <div className="text-xs text-kuesa-text-secondary">Email</div>
                  <div className="text-sm font-medium text-kuesa-text truncate">{user.email}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-kuesa-green-light rounded-xl p-4">
                <ShieldCheck className="w-4 h-4 text-kuesa-green-dark shrink-0" strokeWidth={1.75} />
                <div>
                  <div className="text-xs text-kuesa-text-secondary">Signed in with</div>
                  <div className="text-sm font-medium text-kuesa-text capitalize">
                    {user.authProvider}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 md:p-8 mb-6">
            <div className="font-medium text-kuesa-text mb-4">Professional details</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 bg-kuesa-green-light rounded-xl p-4">
                <GraduationCap className="w-4 h-4 text-kuesa-green-dark shrink-0" strokeWidth={1.75} />
                <div>
                  <div className="text-xs text-kuesa-text-secondary">Graduation year</div>
                  <div className="text-sm font-medium text-kuesa-text">
                    {user.graduationYear || "Not provided"}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-kuesa-green-light rounded-xl p-4">
                <Briefcase className="w-4 h-4 text-kuesa-green-dark shrink-0" strokeWidth={1.75} />
                <div>
                  <div className="text-xs text-kuesa-text-secondary">Current occupation</div>
                  <div className="text-sm font-medium text-kuesa-text">
                    {user.currentOccupation || "Not provided"}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-kuesa-green-light rounded-xl p-4">
                <Building2 className="w-4 h-4 text-kuesa-green-dark shrink-0" strokeWidth={1.75} />
                <div>
                  <div className="text-xs text-kuesa-text-secondary">Current employer</div>
                  <div className="text-sm font-medium text-kuesa-text">
                    {user.currentEmployer || "Not provided"}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {user.membershipStatus === "pending" && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-sm text-amber-800">
              Your alumni membership is awaiting payment verification. This
              usually takes 1–2 days. You&apos;ll gain full access once confirmed.
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
