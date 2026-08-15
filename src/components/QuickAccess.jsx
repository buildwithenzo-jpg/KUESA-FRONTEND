import Link from "next/link";
import { Users, Monitor, Building2, CalendarDays, BookOpen, Handshake, ArrowRight } from "lucide-react";

const items = [
  {
    icon: Users,
    title: "Join KUESA",
    description: "Become a member and connect with the economics community.",
    href: "/signup",
  },
  {
    icon: Monitor,
    title: "Student Portal",
    description: "Access KUESA resources, materials and important announcements.",
    href: "/member-dashboard",
  },
  {
    icon: Building2,
    title: "Departments",
    description: "Explore our 7 departments and their roles in shaping KUESA.",
    href: "/departments",
  },
  {
    icon: CalendarDays,
    title: "Events",
    description: "Discover upcoming conferences, forums and activities.",
    href: "/events",
  },
  {
    icon: BookOpen,
    title: "Research",
    description: "Explore economic research, publications and student insights.",
    href: "/resources",
  },
  {
    icon: Handshake,
    title: "Partnerships",
    description: "Partner with KUESA and support impactful student initiatives.",
    href: "/partner-with-us",
  },
];

export default function QuickAccess() {
  return (
    <section className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 -mt-8 md:-mt-10">
      <div className="bg-white rounded-3xl border border-kuesa-border shadow-xl shadow-kuesa-green-dark/10 p-5 md:p-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-2 lg:gap-0">
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.title}
              href={item.href}
              className={`group px-2 md:px-4 py-2 ${
                i > 0 ? "lg:border-l lg:border-kuesa-border" : ""
              }`}
            >
              <div className="w-12 h-12 rounded-[14px] bg-kuesa-green-pale flex items-center justify-center mb-4 transition-colors duration-300 group-hover:bg-kuesa-green">
                <Icon
                  className="w-5 h-5 text-kuesa-green transition-colors duration-300 group-hover:text-white"
                  strokeWidth={1.75}
                />
              </div>
              <div className="font-semibold text-kuesa-text text-sm mb-1.5">{item.title}</div>
              <p className="text-xs text-kuesa-text-secondary leading-relaxed mb-3">
                {item.description}
              </p>
              <ArrowRight
                className="w-4 h-4 text-kuesa-green transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={2}
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
