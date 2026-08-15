import Link from "next/link";
import ComingSoonCard from "./ComingSoonCard";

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

export default async function Partners() {
  const partners = await getPartners();

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-24">
        <div className="flex items-center justify-between mb-10">
          <div>
            <span className="inline-block text-xs font-medium text-kuesa-green bg-kuesa-green-pale px-3 py-1.5 rounded-full mb-4">
              Our Partners
            </span>
          </div>
          {partners.length > 0 && (
            <Link
              href="/partners"
              className="text-sm font-medium text-kuesa-green hover:underline"
            >
              View all partners →
            </Link>
          )}
        </div>

        {partners.length === 0 ? (
          <div className="kuesa-card">
            <ComingSoonCard label="Our partners" />
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
            {partners.slice(0, 8).map((partner) => (
              <div
                key={partner._id}
                className="flex items-center justify-center h-12"
              >
                {partner.logo ? (
                  <img
                    src={`${API_URL}${partner.logo}`}
                    alt={partner.name}
                    className="max-h-10 max-w-[120px] object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                  />
                ) : (
                  <span className="text-sm font-medium text-kuesa-text-muted hover:text-kuesa-green transition-colors">
                    {partner.name}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
