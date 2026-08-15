import { Target, Eye, Star } from "lucide-react";

const pillars = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To empower students with economic knowledge, leadership skills and ethical values.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To be the leading student association shaping innovative economic leaders in Kenya and beyond.",
  },
  {
    icon: Star,
    title: "Our Values",
    description: "Integrity, excellence, collaboration, innovation and service.",
  },
];

export default function AboutPreview() {
  return (
    <section className="max-w-7xl mx-auto px-5 md:px-10 pt-16 pb-16 md:pt-20 md:pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_1.4fr] gap-10 lg:gap-14 items-start">
        <div>
          <span className="inline-block text-xs font-medium text-kuesa-green-dark bg-kuesa-green-light px-3 py-1.5 rounded-full mb-4">
            About KUESA
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-kuesa-text leading-tight mb-4">
            A community built for future{" "}
            <span className="text-kuesa-green">economic leaders</span>
          </h2>
          <p className="text-base text-kuesa-text-secondary leading-relaxed">
            KUESA brings together Kenyatta University students passionate
            about economics, finance and public policy — connecting them
            with mentorship, research opportunities and a network that
            extends well beyond graduation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="kuesa-card p-6"
              >
                <div className="w-12 h-12 rounded-full bg-kuesa-green-light flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-kuesa-green-dark" strokeWidth={1.75} />
                </div>
                <div className="font-semibold text-kuesa-text mb-2">{pillar.title}</div>
                <p className="text-sm text-kuesa-text-secondary leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
