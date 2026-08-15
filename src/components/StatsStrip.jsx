import { Users, CalendarDays, Building2, Handshake } from "lucide-react";

const stats = [
  { icon: Users, value: "500+", label: "Active Members" },
  { icon: CalendarDays, value: "40+", label: "Events" },
  { icon: Building2, value: "7", label: "Departments" },
  { icon: Handshake, value: "8", label: "Partners" },
];

export default function StatsStrip() {
  return (
    <div className="max-w-7xl mx-auto px-5 md:px-10 pt-10 md:pt-14">
      <div
        className="relative overflow-hidden bg-kuesa-green-dark rounded-3xl shadow-xl shadow-kuesa-green-dark/20 px-6 md:px-10 py-8 md:py-10"
      >
        {/* subtle radial pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-60"
          style={{
            background:
              "radial-gradient(circle at 15% 20%, rgba(123,207,69,0.10), transparent 35%), radial-gradient(circle at 85% 80%, rgba(123,207,69,0.08), transparent 40%)",
          }}
        />
        <div className="relative grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className={`flex items-center gap-4 ${
                  i > 0 ? "md:border-l md:border-white/10 md:pl-4" : ""
                }`}
              >
                <div className="w-11 h-11 rounded-full bg-kuesa-green flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-white" strokeWidth={1.75} />
                </div>
                <div>
                  <div className="text-xl md:text-2xl font-bold text-white leading-none">
                    {stat.value}
                  </div>
                  <div className="text-xs text-white/70 mt-1">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
