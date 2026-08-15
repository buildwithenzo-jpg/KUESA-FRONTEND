import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Partners | KUESA",
  description: "Organizations KUESA partners with.",
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function getPartners() {
  try {
    const res = await fetch(`${API_URL}/api/partners`, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return data.partners || [];
  } catch {
    return [];
  }
}

export default async function PartnersPage() {
  const partners = await getPartners();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="bg-kuesa-green-light">
          <div className="max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-20">
            <span className="inline-block text-xs font-medium text-kuesa-green-dark bg-white px-3 py-1.5 rounded-full mb-4">
              Partners
            </span>
            <h1 className="text-3xl md:text-4xl font-semibold text-kuesa-text mb-4 max-w-2xl">
              Organizations we work with
            </h1>
            <p className="text-base text-kuesa-text-secondary leading-relaxed max-w-2xl">
              KUESA partners with corporate, academic, and media organizations
              to create opportunities for our members.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-20">
          {partners.length === 0 ? (
            <div className="border border-dashed border-kuesa-green/40 rounded-2xl p-10 text-center text-sm text-kuesa-text-secondary">
              Our partners will be listed here soon.
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {partners.map((partner) => {
                const Card = (
                  <div className="rounded-2xl border border-black/5 p-6 flex flex-col items-center text-center hover:shadow-sm transition-shadow h-full">
                    {partner.logo ? (
                      <img
                        src={`${API_URL}${partner.logo}`}
                        alt={partner.name}
                        className="h-16 w-full object-contain mb-4"
                      />
                    ) : (
                      <div className="h-16 w-full flex items-center justify-center mb-4">
                        <span className="text-lg font-semibold text-kuesa-green-dark">
                          {partner.name}
                        </span>
                      </div>
                    )}
                    <div className="text-sm font-medium text-kuesa-text mb-1">
                      {partner.name}
                    </div>
                    {partner.description && (
                      <p className="text-xs text-kuesa-text-secondary line-clamp-2">
                        {partner.description}
                      </p>
                    )}
                  </div>
                );

                return partner.website ? (
                  <a
                    key={partner._id}
                    href={partner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {Card}
                  </a>
                ) : (
                  <div key={partner._id}>{Card}</div>
                );
              })}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
