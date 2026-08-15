import Link from "next/link";
import { GraduationCap, Users, LineChart, Handshake } from "lucide-react";

const pillars = [
  {
    icon: GraduationCap,
    title: "Academic growth",
    description:
      "Research opportunities, study groups and exposure to real economic analysis beyond the classroom.",
  },
  {
    icon: Users,
    title: "Mentorship",
    description:
      "Direct access to alumni and industry professionals guiding students through their career path.",
  },
  {
    icon: LineChart,
    title: "Career readiness",
    description:
      "Workshops, internships and networking that prepare members for economics, finance and policy careers.",
  },
  {
    icon: Handshake,
    title: "Community",
    description:
      "A student-led network built on collaboration, leadership and shared ambition.",
  },
];

export default function Impact() {
  return (
    <section className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-20">
      <div className="flex items-center justify-between mb-10">
        <div>
          <span className="inline-block text-xs font-medium text-kuesa-green-dark bg-kuesa-green-light px-3 py-1.5 rounded-full mb-4">
            Impact
          </span>
          <h2 className="text-2xl md:text-3xl font-semibold text-kuesa-text">
            What KUESA makes possible
          </h2>
        </div>
        <Link
          href="/impact"
          className="hidden md:block text-sm font-medium text-kuesa-green-dark hover:underline"
        >
          See our full impact →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div key={pillar.title} className="rounded-2xl border border-black/5 p-6">
              <div className="w-11 h-11 rounded-xl bg-kuesa-green-light flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-kuesa-green-dark" strokeWidth={1.75} />
              </div>
              <div className="font-medium text-kuesa-text mb-2">{pillar.title}</div>
              <div className="text-sm text-kuesa-text-secondary leading-relaxed">
                {pillar.description}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
