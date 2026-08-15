import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Impact | KUESA",
  description:
    "How KUESA creates impact for its members and the wider community, as set out in the KUESA Constitution.",
};

const impactAreas = [
  {
    title: "Bridging academia and industry",
    illustration: "/illustrations/bridging-academia-industry.svg",
    description:
      "KUESA closes the gap between classroom knowledge and industry practice through internships, attachments, career fairs and corporate liaisons — giving members a direct path from theory to real-world experience.",
  },
  {
    title: "Advancing economic research",
    illustration: "/illustrations/economic-research.svg",
    description:
      "Members build understanding of economics for themselves and the wider public through research, publications and social media — contributing genuine analysis, not just consuming it.",
  },
  {
    title: "Building industry linkages",
    illustration: "/illustrations/leadership-growth.svg",
    description:
      "By building linkages with prominent academics and professional leaders, KUESA gives members access to mentorship and networks that carry well beyond graduation.",
  },
  {
    title: "Community outreach",
    illustration: "/illustrations/community-outreach.svg",
    description:
      "KUESA participates in the social and economic development of the community around it through outreach initiatives — putting economic thinking to work beyond the university.",
  },
];

export default function ImpactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="bg-kuesa-green-light">
          <div className="max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-20">
            <span className="inline-block text-xs font-medium text-kuesa-green-dark bg-white px-3 py-1.5 rounded-full mb-4">
              Impact
            </span>
            <h1 className="text-3xl md:text-4xl font-semibold text-kuesa-text mb-4 max-w-2xl">
              What KUESA makes possible
            </h1>
            <p className="text-base text-kuesa-text-secondary leading-relaxed max-w-2xl">
              KUESA&apos;s impact flows directly from its constitutional aims —
              nurturing world class economic leaders who can confront
              conventional thinking to deliver solutions to the economic
              challenges of our time.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {impactAreas.map((area) => (
              <div key={area.title} className="rounded-2xl overflow-hidden border border-black/5">
                <img
                  src={area.illustration}
                  alt={area.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6 md:p-7">
                  <div className="font-medium text-kuesa-text text-lg mb-2">
                    {area.title}
                  </div>
                  <p className="text-sm text-kuesa-text-secondary leading-relaxed">
                    {area.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-kuesa-green">
          <div className="max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-16 text-center">
            <p className="text-white text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
              &ldquo;Nurturing world class Economic leaders who can confront
              conventional thinking to deliver solutions to the economic
              challenges of the Millennium.&rdquo;
            </p>
            <p className="text-white/80 text-sm mt-4">— KUESA Vision, Article 3</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
