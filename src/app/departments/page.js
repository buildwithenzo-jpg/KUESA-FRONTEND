import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Megaphone,
  Landmark,
  Search,
  Link2,
  Settings,
  ShieldCheck,
  FileText,
} from "lucide-react";

export const metadata = {
  title: "Departments | KUESA",
  description:
    "The seven department sub-committees that run KUESA, and what each one does.",
};

const departments = [
  {
    name: "Finance",
    icon: Landmark,
    lead: "Chaired by the Director of Finance",
    summary:
      "Manages the Association's money — from banking and record-keeping to raising funds through partnerships.",
    functions: [
      "Chair the Finance sub-committee",
      "Serve as the chief signatory of the Association's bank account",
      "Receive and bank all funds belonging to the Association",
      "Maintain and keep the Association's financial records",
      "Prepare financial statements at the end of every semester",
      "Mobilize funding through partnerships and other income-generating activities",
    ],
  },
  {
    name: "Publicity & Marketing",
    icon: Megaphone,
    lead: "Chaired by the Director of Marketing",
    summary:
      "Keeps members and the wider public informed and engaged, and manages KUESA's public image.",
    functions: [
      "Chair the Publicity and Marketing sub-committee",
      "Publicize and create awareness of all important Association events",
      "Update and manage the Association's social media platforms",
      "Coordinate merchandise for publicity, income generation, or events",
      "Promote member interest, engagement and participation",
      "Organize \"fun-day\" excursion activities",
    ],
  },
  {
    name: "Operations",
    icon: Settings,
    lead: "Chaired by the Director of Operations",
    summary:
      "The logistical backbone of KUESA — keeping events, systems and departments running smoothly.",
    functions: [
      "Chair the Operations sub-committee",
      "Serve as the chief logistical officer of the Association",
      "Assist in planning and implementing the Association's activities",
      "Oversee digital systems including the members' database, website and chat-bot",
      "Develop and maintain online tools to support coordination and communication",
      "Coordinate between departments to keep projects on schedule",
      "Evaluate events, gather feedback and suggest improvements",
      "Prepare reports after major events",
    ],
  },
  {
    name: "Internal Audit",
    icon: ShieldCheck,
    lead: "Chaired by the Director of Internal Audit",
    summary:
      "An internal check on KUESA's finances, ensuring accuracy and accountability.",
    functions: [
      "Chair the Internal Audit sub-committee",
      "Serve as an internal check on the Executive Body's financial activities",
      "Inspect and verify the accuracy of financial statements",
      "Audit financial reports and give recommendations to the Executive Body",
      "Present the audit report to the Advisory Committee through the Chairperson",
      "Present the audit report to members at the Annual General Meeting",
    ],
  },
  {
    name: "Research & Publications",
    icon: Search,
    lead: "Chaired by the Director of Research",
    summary:
      "Drives KUESA's academic and intellectual contribution to economics on campus and beyond.",
    functions: [
      "Chair the Research and Publications sub-committee",
      "Prepare academic publications on current economic issues and weekly educational content",
      "Organize and coordinate educational webinars",
      "Lead the research wing during the Annual Economic Symposium",
      "Plan educational engagements such as inter-institutional debates",
    ],
  },
  {
    name: "Linkages",
    icon: Link2,
    lead: "Chaired by the Director of Linkages",
    summary:
      "Connects members with the professional world through partnerships, internships and events.",
    functions: [
      "Chair the Linkages sub-committee",
      "Serve as the chief liaison agent with corporate partners",
      "Organize corporate visits for the Association",
      "Source new partnerships and maintain existing corporate relationships",
      "Source internship and industrial attachment opportunities for members",
      "Identify and invite speakers for events and activities",
      "Facilitate career workshops and corporate engagement days",
    ],
  },
  {
    name: "Secretary General's Office",
    icon: FileText,
    lead: "Chaired by the Secretary General",
    summary:
      "Keeps KUESA organized — correspondence, records, and coordination across the Association.",
    functions: [
      "Chair the Secretary General's sub-committee",
      "Deputize the Vice Chairperson when required",
      "Serve as Chief of Staff to the Chairperson",
      "Handle all correspondence of the Association",
      "Make preparations ahead of meetings and keep the minutes",
      "Maintain member records together with the Director of Operations",
      "Organize Corporate Social Responsibility outreach activities",
      "Assist in planning the Annual Symposium with the Director of Research",
      "Organize the distribution of membership certificates",
    ],
  },
];

export default function DepartmentsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="bg-kuesa-green-light">
          <div className="max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-20">
            <span className="inline-block text-xs font-medium text-kuesa-green-dark bg-white px-3 py-1.5 rounded-full mb-4">
              Departments
            </span>
            <h1 className="text-3xl md:text-4xl font-semibold text-kuesa-text mb-4">
              The seven departments that run KUESA
            </h1>
            <p className="text-base text-kuesa-text-secondary leading-relaxed max-w-2xl">
              Each department is a sub-committee chaired by an elected
              Director, as established under Article 13 of the KUESA
              Constitution. Members join a department by expressing interest
              in writing to its Director, subject to approval and vetting by
              the Chairperson.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {departments.map((dept) => {
              const Icon = dept.icon;
              return (
                <div
                  key={dept.name}
                  className="rounded-2xl border border-black/5 p-6 md:p-8"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-kuesa-green-light flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-kuesa-green-dark" strokeWidth={1.75} />
                    </div>
                    <div>
                      <div className="font-medium text-kuesa-text">{dept.name}</div>
                      <div className="text-xs text-kuesa-text-secondary">{dept.lead}</div>
                    </div>
                  </div>

                  <p className="text-sm text-kuesa-text-secondary leading-relaxed mb-5">
                    {dept.summary}
                  </p>

                  <ul className="space-y-2">
                    {dept.functions.map((fn) => (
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
        </section>
      </main>
      <Footer />
    </>
  );
}
