import Link from "next/link";
import {
  Megaphone,
  Landmark,
  Search,
  Link2,
  Settings,
  ShieldCheck,
  FileText,
  ArrowRight,
} from "lucide-react";

const departments = [
  { name: "Finance", icon: Landmark, description: "Manages funds and financial records." },
  { name: "Publicity & Marketing", icon: Megaphone, description: "Publicity, social media and engagement." },
  { name: "Operations", icon: Settings, description: "Logistics, systems and coordination." },
  { name: "Internal Audit", icon: ShieldCheck, description: "Financial oversight and accountability." },
  { name: "Research & Publications", icon: Search, description: "Research, content and the Symposium." },
  { name: "Linkages", icon: Link2, description: "Corporate partnerships and internships." },
  { name: "Secretary General's Office", icon: FileText, description: "Correspondence, records and outreach." },
];

export default function Departments() {
  return (
    <section className="bg-kuesa-green-light">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-24">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
          <div>
            <span className="inline-block text-xs font-medium text-kuesa-green bg-white px-3 py-1.5 rounded-full mb-4">
              Our Departments
            </span>
            <h2 className="text-2xl md:text-4xl font-extrabold text-kuesa-text leading-tight max-w-lg">
              Seven departments.
              <br />
              One mission.
            </h2>
            <p className="text-sm text-kuesa-text-secondary max-w-md mt-3">
              A shared commitment to economic excellence.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {departments.map((dept) => {
            const Icon = dept.icon;
            return (
              <Link
                key={dept.name}
                href="/departments"
                className="group kuesa-card bg-white p-5 flex flex-col"
              >
                <div className="w-11 h-11 rounded-[14px] bg-kuesa-green-pale flex items-center justify-center mb-4 transition-colors duration-300 group-hover:bg-kuesa-green">
                  <Icon
                    className="w-5 h-5 text-kuesa-green transition-colors duration-300 group-hover:text-white"
                    strokeWidth={1.75}
                  />
                </div>
                <div className="font-semibold text-kuesa-text text-sm mb-2 leading-snug">
                  {dept.name}
                </div>
                <p className="text-xs text-kuesa-text-secondary leading-relaxed mb-4 flex-1">
                  {dept.description}
                </p>
                <ArrowRight
                  className="w-4 h-4 text-kuesa-green transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </Link>
            );
          })}
        </div>

        <Link
          href="/departments"
          className="inline-flex items-center gap-2 text-sm font-medium px-6 py-3 rounded-full bg-kuesa-green text-white hover:bg-kuesa-green-dark hover:-translate-y-0.5 transition-all duration-300 mt-10"
        >
          Explore All Departments
          <ArrowRight className="w-4 h-4" strokeWidth={2} />
        </Link>
      </div>
    </section>
  );
}
