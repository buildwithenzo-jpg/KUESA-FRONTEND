import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MembershipRegister from "@/components/MembershipRegister";
import { Target, Eye, Flag, HeartHandshake, Lightbulb, Scale, Users, Clock, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "About KUESA | Kenyatta University Economics Students' Association",
  description:
    "KUESA's mission, vision, motto, values, and objectives, as set out in the KUESA Constitution.",
};

const values = [
  { name: "Service", icon: HeartHandshake },
  { name: "Curiosity and innovation", icon: Lightbulb },
  { name: "Equity and inclusion", icon: Scale },
  { name: "Collaboration", icon: Users },
  { name: "Professionalism and punctuality", icon: Clock },
  { name: "Accountability and transparency", icon: ShieldCheck },
];

const objectives = [
  "Bridge the gap between classroom knowledge and industry through internships, attachments, career fairs and corporate liaisons.",
  "Promote understanding of economics among members and the wider public through research, publications and social media.",
  "Further academic knowledge and industry practice by building linkages with prominent academics and professional leaders.",
  "Participate in the social and economic development of the community around KUESA through outreach initiatives.",
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="bg-kuesa-green-light">
          <div className="max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-20">
            <span className="inline-block text-xs font-medium text-kuesa-green-dark bg-white px-3 py-1.5 rounded-full mb-4">
              About KUESA
            </span>
            <h1 className="text-3xl md:text-4xl font-semibold text-kuesa-text mb-4 max-w-3xl">
              The Kenyatta University Economics Students&apos; Association
            </h1>
            <p className="text-base text-kuesa-text-secondary leading-relaxed max-w-2xl">
              Established as a student body under the governing framework of
              Kenyatta University, KUESA exists to nurture future economists
              of national and international standing through a common
              interest in economics, professional growth and community
              impact.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="rounded-2xl border border-black/5 p-6 md:p-8">
              <div className="w-11 h-11 rounded-xl bg-kuesa-green-light flex items-center justify-center mb-4">
                <Target className="w-5 h-5 text-kuesa-green-dark" strokeWidth={1.75} />
              </div>
              <div className="font-medium text-kuesa-text mb-3">Mission</div>
              <p className="text-sm text-kuesa-text-secondary leading-relaxed">
                To create an enabling and challenging environment for the
                accomplishment of academic, professional and social pursuits
                for everyone interested in the field of Economics through the
                facilitation of internships, seminars, career talks and other
                social discourses.
              </p>
            </div>

            <div className="rounded-2xl border border-black/5 p-6 md:p-8">
              <div className="w-11 h-11 rounded-xl bg-kuesa-green-light flex items-center justify-center mb-4">
                <Eye className="w-5 h-5 text-kuesa-green-dark" strokeWidth={1.75} />
              </div>
              <div className="font-medium text-kuesa-text mb-3">Vision</div>
              <p className="text-sm text-kuesa-text-secondary leading-relaxed">
                Nurturing world class Economic leaders who can confront
                conventional thinking to deliver solutions to the economic
                challenges of the Millennium.
              </p>
            </div>

            <div className="rounded-2xl border border-black/5 p-6 md:p-8">
              <div className="w-11 h-11 rounded-xl bg-kuesa-green-light flex items-center justify-center mb-4">
                <Flag className="w-5 h-5 text-kuesa-green-dark" strokeWidth={1.75} />
              </div>
              <div className="font-medium text-kuesa-text mb-3">Motto</div>
              <p className="text-lg text-kuesa-green-dark font-medium leading-relaxed">
                &ldquo;Fostering Economic Leadership&rdquo;
              </p>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-semibold text-kuesa-text mb-3">
              Our values
            </h2>
            <p className="text-sm text-kuesa-text-secondary max-w-2xl mb-8">
              The principles that guide how KUESA operates and how members
              engage with one another.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {values.map((value) => {
                const Icon = value.icon;
                return (
                  <div
                    key={value.name}
                    className="bg-kuesa-green-light rounded-2xl p-5 flex items-center gap-3"
                  >
                    <Icon className="w-5 h-5 text-kuesa-green-dark shrink-0" strokeWidth={1.75} />
                    <span className="text-sm font-medium text-kuesa-text">
                      {value.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-semibold text-kuesa-text mb-3">
              What we do
            </h2>
            <p className="text-sm text-kuesa-text-secondary max-w-2xl mb-8">
              KUESA bridges the gap between economic theory and practical
              industry application through activities including:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                "Professional courses & trainings",
                "Corporate visits",
                "Public lectures and economic debate forums",
                "National economic symposia and summits",
                "Facilitating internships and attachments",
                "Community outreach programs (CSR)",
                "High school mentorship",
                "Social welfare activities such as fun days",
                "Gala dinners",
                "Coffee evenings with alumni",
                "Mentorship outreach amongst its members",
              ].map((activity) => (
                <div key={activity} className="flex gap-3 items-start bg-kuesa-green-light rounded-xl p-4">
                  <span className="text-kuesa-green-dark font-medium shrink-0">»</span>
                  <span className="text-sm text-kuesa-text">{activity}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-16 rounded-2xl bg-kuesa-text text-white p-6 md:p-10">
            <h2 className="text-2xl md:text-3xl font-semibold mb-3">
              Become a member
            </h2>
            <p className="text-sm text-white/70 leading-relaxed mb-6 max-w-lg">
              New member registration is a one-time fee of{" "}
              <span className="text-white font-medium">Ksh. 300</span>,
              paid via M-Pesa.
            </p>
            <div className="bg-white/10 rounded-xl p-5 space-y-3 max-w-sm mb-8">
              <div className="flex justify-between text-sm">
                <span className="text-white/60">M-Pesa Paybill No.</span>
                <span className="font-medium tracking-wide">247247</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/60">Account No.</span>
                <span className="font-medium tracking-wide">141624#REG</span>
              </div>
            </div>

            <MembershipRegister />
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-kuesa-text mb-3">
              Aims and objectives
            </h2>
            <p className="text-sm text-kuesa-text-secondary max-w-2xl mb-8">
              As set out in Article 4 of the KUESA Constitution.
            </p>
            <div className="space-y-4">
              {objectives.map((objective, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-kuesa-green text-white flex items-center justify-center text-sm font-medium shrink-0">
                    {i + 1}
                  </div>
                  <p className="text-sm md:text-base text-kuesa-text-secondary leading-relaxed pt-1">
                    {objective}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
