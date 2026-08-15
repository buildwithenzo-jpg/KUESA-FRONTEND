import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Crown,
  UserCheck,
  FileText,
  Users,
  GraduationCap,
  ClipboardList,
  Landmark,
  Settings,
  Megaphone,
  ShieldCheck,
  Search,
  Link2,
} from "lucide-react";

export const metadata = {
  title: "Leadership | KUESA",
  description:
    "KUESA's Patron, Advisory Committee and Executive Body, as set out in the KUESA Constitution.",
};

import { team } from "@/data/team";

const executive = [
  {
    title: "Chairperson",
    icon: Crown,
    functions: [
      "Head of the Executive Body",
      "Preside over Annual and Special General Meetings, and chair Executive Board meetings",
      "Serve as the official spokesperson of the Association",
      "Enter into memoranda of understanding with other bodies corporate, in consultation with the Executive Board",
      "Appoint interim office holders when a position falls vacant",
      "Present an End-of-Year report at the Annual General Meeting",
      "Vet incoming members into the various sub-committees",
    ],
  },
  {
    title: "Vice Chairperson",
    icon: UserCheck,
    functions: [
      "Principal assistant to the Chairperson, deputizing when needed",
      "Becomes interim Chairperson if that seat falls vacant",
      "Oversees the operations of the sub-committees",
      "Oversees the Association's mentorship programmes",
      "Coordinates the operations of the Alumni",
    ],
  },
  {
    title: "Secretary General",
    icon: FileText,
    functions: [
      "Chairs the Secretary General's sub-committee",
      "Deputizes the Vice Chairperson if both the Chairperson and Vice Chairperson are unavailable",
      "Serves as Chief of Staff to the Chairperson",
      "Handles all correspondence and keeps the minutes of meetings",
      "Maintains member records together with the Director of Operations",
      "Organizes Corporate Social Responsibility outreach activities",
    ],
  },
  {
    title: "First Year Representatives (Male & Female)",
    icon: Users,
    functions: [
      "Serve as the chief representatives of all first-year students",
      "Present first-years' petitions and concerns to the Executive Board",
      "Perform any other functions assigned to them from time to time",
    ],
  },
];

const directors = [
  { name: "Director of Finance", icon: Landmark },
  { name: "Director of Operations", icon: Settings },
  { name: "Director of Marketing", icon: Megaphone },
  { name: "Director of Internal Audit", icon: ShieldCheck },
  { name: "Director of Research", icon: Search },
  { name: "Director of Linkages", icon: Link2 },
];

export default function LeadershipPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="bg-kuesa-green-light">
          <div className="max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-20">
            <span className="inline-block text-xs font-medium text-kuesa-green-dark bg-white px-3 py-1.5 rounded-full mb-4">
              Leadership
            </span>
            <h1 className="text-3xl md:text-4xl font-semibold text-kuesa-text mb-4 max-w-2xl">
              Who runs KUESA
            </h1>
            <p className="text-base text-kuesa-text-secondary leading-relaxed max-w-2xl">
              KUESA is governed by a Patron, an Advisory Committee, and an
              elected Executive Body, as set out in Chapter 4 of the KUESA
              Constitution. The Executive Body is dissolved and re-elected
              at the end of every academic year.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-20">
          {/* Meet the Team */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-semibold text-kuesa-text mb-3">
              Meet the team
            </h2>
            <p className="text-sm text-kuesa-text-secondary max-w-2xl mb-8">
              The current KUESA Executive Body.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {team.map((person) => (
                <div key={person.name} className="text-center">
                  <div className="relative aspect-square rounded-2xl overflow-hidden mb-3 bg-kuesa-green-light">
                    <Image
                      src={person.photo}
                      alt={person.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  </div>
                  <div className="font-medium text-kuesa-text text-sm">{person.name}</div>
                  <div className="text-xs text-kuesa-green-dark mt-0.5">{person.role}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Patron */}
          <div className="mb-14 rounded-2xl border border-black/5 p-6 md:p-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-11 h-11 rounded-xl bg-kuesa-green-light flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5 text-kuesa-green-dark" strokeWidth={1.75} />
              </div>
              <div className="font-medium text-kuesa-text text-lg">The Patron</div>
            </div>
            <p className="text-sm text-kuesa-text-secondary leading-relaxed mb-4">
              A Senior Member of Faculty in the Department of Economics,
              within the School of Business, Economics and Tourism, with a
              direct and bona fide interest in the growth and success of
              KUESA.
            </p>
            <ul className="space-y-2">
              {[
                "Chairs the Advisory Committee",
                "Facilitates linkages between KUESA and the corporate world",
                "Performs any other function prescribed to the office from time to time",
              ].map((fn) => (
                <li key={fn} className="flex gap-2 text-sm text-kuesa-text">
                  <span className="text-kuesa-green-dark mt-0.5">•</span>
                  <span>{fn}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Advisory Committee */}
          <div className="mb-14 rounded-2xl border border-black/5 p-6 md:p-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-11 h-11 rounded-xl bg-kuesa-green-light flex items-center justify-center shrink-0">
                <ClipboardList className="w-5 h-5 text-kuesa-green-dark" strokeWidth={1.75} />
              </div>
              <div className="font-medium text-kuesa-text text-lg">The Advisory Committee</div>
            </div>
            <p className="text-sm text-kuesa-text-secondary leading-relaxed mb-4">
              A seven-member body with an oversight role over the Executive
              Body: the Patron, the sitting Chairperson, two faculty members,
              and three alumni members of good standing.
            </p>
            <ul className="space-y-2">
              {[
                "Provides advisory services to the Executive Body",
                "Receives and reviews departmental reports, and provides recommendations",
                "Receives and reviews financial statements and audit reports, and provides recommendations",
                "Inspects the activities of the Executive Board and the Association at large",
              ].map((fn) => (
                <li key={fn} className="flex gap-2 text-sm text-kuesa-text">
                  <span className="text-kuesa-green-dark mt-0.5">•</span>
                  <span>{fn}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Executive Body */}
          <div className="mb-10">
            <h2 className="text-2xl md:text-3xl font-semibold text-kuesa-text mb-3">
              The Executive Body
            </h2>
            <p className="text-sm text-kuesa-text-secondary max-w-2xl">
              The Association's chief governing organ, elected annually.
              Every position on the Executive Body is elective.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {executive.map((role) => {
              const Icon = role.icon;
              return (
                <div
                  key={role.title}
                  className="rounded-2xl border border-black/5 p-6 md:p-8"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-kuesa-green-light flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-kuesa-green-dark" strokeWidth={1.75} />
                    </div>
                    <div className="font-medium text-kuesa-text">{role.title}</div>
                  </div>
                  <ul className="space-y-2">
                    {role.functions.map((fn) => (
                      <li key={fn} className="flex gap-2 text-sm text-kuesa-text">
                        <span className="text-kuesa-green-dark mt-0.5">•</span>
                        <span>{fn}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Directors */}
          <div className="bg-kuesa-green-light rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <div>
                <div className="font-medium text-kuesa-text text-lg mb-1">
                  The six Directors
                </div>
                <p className="text-sm text-kuesa-text-secondary">
                  Each also chairs one of KUESA&apos;s departments — see the full
                  function list for each.
                </p>
              </div>
              <Link
                href="/departments"
                className="text-sm font-medium text-kuesa-green-dark hover:underline whitespace-nowrap"
              >
                View departments →
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {directors.map((dir) => {
                const Icon = dir.icon;
                return (
                  <div
                    key={dir.name}
                    className="bg-white rounded-xl p-4 flex items-center gap-3"
                  >
                    <Icon className="w-4 h-4 text-kuesa-green-dark shrink-0" strokeWidth={1.75} />
                    <span className="text-sm font-medium text-kuesa-text">
                      {dir.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
