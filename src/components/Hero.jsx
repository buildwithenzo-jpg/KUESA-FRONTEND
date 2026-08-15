import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Building2, ChevronLeft, ChevronRight } from "lucide-react";
import AnimatedLogo from "./AnimatedLogo";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-5 md:px-10 pt-6 md:pt-8">
      <div className="relative rounded-3xl overflow-hidden h-[560px] md:h-[650px] lg:h-[700px] shadow-2xl shadow-kuesa-green-dark/15">
        <Image
          src="/ku-campus-hero.jpg"
          alt="Kenyatta University campus"
          fill
          priority
          className="object-cover kuesa-hero-image"
          sizes="100vw"
        />

        {/* left-to-right dark green gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(0,61,36,0.92) 0%, rgba(0,61,36,0.55) 45%, rgba(0,61,36,0.05) 100%)",
          }}
        />

        {/* subtle decorative dot grid, top right */}
        <div
          className="hidden md:grid absolute right-8 top-8 grid-cols-5 gap-1.5 opacity-30"
          aria-hidden="true"
        >
          {Array.from({ length: 15 }).map((_, i) => (
            <span key={i} className="w-1.5 h-1.5 rounded-full bg-kuesa-green-accent" />
          ))}
        </div>

        {/* content */}
        <div className="relative h-full max-w-2xl px-6 sm:px-10 md:px-14 flex flex-col justify-center">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-white kuesa-glass px-3 py-1.5 rounded-full mb-6 w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-kuesa-green-accent" />
            Kenyatta University Economics Students Association
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-[3.4rem] font-extrabold text-white leading-[1.02] mb-5 tracking-tight">
            Fostering
            <br />
            <span className="text-kuesa-green-accent">Economic</span>
            <br />
            Leadership
          </h1>

          <p className="text-base md:text-lg text-white/85 leading-relaxed max-w-md mb-8">
            Equipping Kenyatta University students with the knowledge,
            networks and opportunities to lead in economics, business and
            public policy.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <Link
              href="/signup"
              className="group inline-flex items-center gap-2 text-sm font-medium px-6 py-3.5 rounded-full bg-kuesa-green text-white hover:bg-kuesa-green-dark hover:-translate-y-0.5 hover:shadow-lg hover:shadow-kuesa-green/30 transition-all duration-300"
            >
              Join KUESA
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={2} />
            </Link>
            <Link
              href="/departments"
              className="inline-flex items-center gap-2 text-sm font-medium px-6 py-3.5 rounded-full border border-white/50 text-white hover:bg-white/10 transition-colors"
            >
              <Building2 className="w-4 h-4" strokeWidth={1.75} />
              Explore Departments
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {["/members/member-1.jpg", "/members/member-2.jpg", "/members/member-3.jpg", "/members/member-4.jpg"].map((photo, i) => (
                <div
                  key={photo}
                  className="relative w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-sm"
                  style={{ zIndex: 4 - i }}
                >
                  <Image src={photo} alt="KUESA member" fill className="object-cover" sizes="40px" />
                </div>
              ))}
            </div>
            <div>
              <div className="text-lg font-bold text-white leading-none">500+</div>
              <div className="text-xs text-white/70 mt-0.5">Active members</div>
            </div>
          </div>
        </div>

        {/* logo badge, right side */}
        <div className="hidden sm:flex absolute top-1/2 right-10 md:right-16 -translate-y-1/2 items-center justify-center">
          <div className="absolute w-40 h-40 rounded-full border border-white/25 kuesa-logo-ring" />
          <div className="w-28 h-28 md:w-32 md:h-32 rounded-full kuesa-glass shadow-xl p-4">
            <AnimatedLogo variant="hero" className="relative w-full h-full" />
          </div>
        </div>

        {/* decorative carousel arrows */}
        <button
          type="button"
          aria-hidden="true"
          tabIndex={-1}
          className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full kuesa-glass items-center justify-center text-white pointer-events-none"
        >
          <ChevronLeft className="w-4 h-4" strokeWidth={2} />
        </button>
        <button
          type="button"
          aria-hidden="true"
          tabIndex={-1}
          className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full kuesa-glass items-center justify-center text-white pointer-events-none"
        >
          <ChevronRight className="w-4 h-4" strokeWidth={2} />
        </button>

        {/* decorative carousel dots */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-1.5" aria-hidden="true">
          <span className="w-5 h-1.5 rounded-full bg-white" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
        </div>
      </div>
    </section>
  );
}
