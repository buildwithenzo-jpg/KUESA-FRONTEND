import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { team } from "@/data/team";

export default function LeadershipPreview() {
  return (
    <section className="bg-kuesa-green-dark relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-60"
        style={{
          background:
            "radial-gradient(circle at 90% 10%, rgba(123,207,69,0.10), transparent 35%)",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-24">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
          <div>
            <span className="inline-block text-xs font-medium text-kuesa-green-accent bg-white/10 px-3 py-1.5 rounded-full mb-4">
              Leadership
            </span>
            <h2 className="text-2xl md:text-4xl font-extrabold text-white">
              Meet the KUESA Leadership
            </h2>
          </div>
          <Link
            href="/leadership"
            className="flex items-center gap-1.5 text-sm font-medium text-white/80 hover:text-white transition-colors"
          >
            View All Leaders
            <ArrowRight className="w-4 h-4" strokeWidth={2} />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {team.slice(0, 6).map((person) => (
            <div
              key={person.name}
              className="group relative rounded-2xl overflow-hidden aspect-[3/4]"
            >
              <Image
                src={person.photo}
                alt={person.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 16vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <div className="text-white text-sm font-medium leading-tight">{person.name}</div>
                <div className="text-kuesa-green-accent text-xs mt-0.5 leading-tight">
                  {person.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
