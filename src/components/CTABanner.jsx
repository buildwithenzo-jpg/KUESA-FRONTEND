import Link from "next/link";

export default function CTABanner() {
  return (
    <section className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-20">
      <div className="bg-kuesa-green rounded-3xl px-8 py-14 md:py-16 text-center">
        <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
          Ready to get involved?
        </h2>
        <p className="text-white/90 text-base max-w-xl mx-auto mb-8">
          Join KUESA as a member, or partner with us to support the next
          generation of economic leaders at Kenyatta University.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/member-dashboard"
            className="text-sm font-medium px-6 py-3 rounded-full bg-white text-kuesa-green-dark hover:bg-kuesa-green-light transition-colors"
          >
            Member Dashboard
          </Link>
          <Link
            href="/alumni-dashboard"
            className="text-sm font-medium px-6 py-3 rounded-full border border-white text-white hover:bg-white/10 transition-colors"
          >
            Alumni Dashboard
          </Link>
          <Link
            href="/partner-with-us"
            className="text-sm font-medium px-6 py-3 rounded-full border border-white text-white hover:bg-white/10 transition-colors"
          >
            Partner With Us
          </Link>
        </div>
      </div>
    </section>
  );
}
