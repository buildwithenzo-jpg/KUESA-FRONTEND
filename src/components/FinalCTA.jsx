import Link from "next/link";
import { Users } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="max-w-7xl mx-auto px-5 md:px-10 pb-16 md:pb-24">
      <div
        className="relative overflow-hidden rounded-3xl px-6 sm:px-10 md:px-14 py-10 md:py-14"
        style={{
          background: "linear-gradient(120deg, #003D24, #178A3B)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none opacity-50"
          style={{
            background:
              "radial-gradient(circle at 85% 20%, rgba(123,207,69,0.18), transparent 40%)",
          }}
        />
        <div className="relative flex flex-col md:flex-row items-center md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex w-14 h-14 rounded-full bg-white/15 items-center justify-center shrink-0">
              <Users className="w-6 h-6 text-white" strokeWidth={1.75} />
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2">
                Shape the future of economics
              </h2>
              <p className="text-sm md:text-base text-white/80 max-w-xl">
                Join a vibrant community of students building the knowledge,
                leadership and networks that will shape tomorrow&apos;s economy.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 shrink-0">
            <Link
              href="/signup"
              className="text-sm font-medium px-6 py-3 rounded-full bg-white text-kuesa-green-dark hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
            >
              Join KUESA Today
            </Link>
            <Link
              href="/partner-with-us"
              className="text-sm font-medium px-6 py-3 rounded-full border border-white/50 text-white hover:bg-white/10 transition-colors"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
