import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FileText, Download } from "lucide-react";

export const metadata = {
  title: "Resources | KUESA",
  description: "Research papers, CSR reports, and other resources from KUESA.",
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const categoryLabels = {
  research: "Research",
  csr: "CSR",
  report: "Report",
  guide: "Guide",
  other: "Other",
};

async function getResources() {
  try {
    const res = await fetch(`${API_URL}/api/resources`, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return data.resources || [];
  } catch {
    return [];
  }
}

function formatSize(bytes) {
  if (!bytes) return "";
  const mb = bytes / (1024 * 1024);
  return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`;
}

export default async function ResourcesPage() {
  const resources = await getResources();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="bg-kuesa-green-light">
          <div className="max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-20">
            <span className="inline-block text-xs font-medium text-kuesa-green-dark bg-white px-3 py-1.5 rounded-full mb-4">
              Resources
            </span>
            <h1 className="text-3xl md:text-4xl font-semibold text-kuesa-text mb-4 max-w-2xl">
              Research, reports, and resources
            </h1>
            <p className="text-base text-kuesa-text-secondary leading-relaxed max-w-2xl">
              Publications, CSR reports, and other resources from KUESA,
              available for members and the public.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-20">
          {resources.length === 0 ? (
            <div className="border border-dashed border-kuesa-green/40 rounded-2xl p-10 text-center text-sm text-kuesa-text-secondary">
              Resources will be posted here soon.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {resources.map((resource) => (
                <a
                  key={resource._id}
                  href={`${API_URL}${resource.fileUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 rounded-2xl border border-black/5 p-6 hover:shadow-sm transition-shadow"
                >
                  <div className="w-11 h-11 rounded-xl bg-kuesa-green-light flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5 text-kuesa-green-dark" strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium text-kuesa-green-dark bg-kuesa-green-light px-2 py-0.5 rounded-full">
                        {categoryLabels[resource.category] || "Other"}
                      </span>
                    </div>
                    <div className="font-medium text-kuesa-text text-sm mb-1">
                      {resource.title}
                    </div>
                    {resource.description && (
                      <p className="text-xs text-kuesa-text-secondary line-clamp-2 mb-2">
                        {resource.description}
                      </p>
                    )}
                    <div className="flex items-center gap-1.5 text-xs text-kuesa-green-dark font-medium">
                      <Download className="w-3.5 h-3.5" strokeWidth={1.75} />
                      {resource.fileType?.toUpperCase()}
                      {resource.fileSize ? ` · ${formatSize(resource.fileSize)}` : ""}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
