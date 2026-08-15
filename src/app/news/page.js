import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar } from "lucide-react";

export const metadata = {
  title: "News & Updates | KUESA",
  description: "The latest news and updates from KUESA.",
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function getArticles() {
  try {
    const res = await fetch(`${API_URL}/api/news?limit=24`, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return data.articles || [];
  } catch {
    return [];
  }
}

export default async function NewsPage() {
  const articles = await getArticles();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="bg-kuesa-green-light">
          <div className="max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-20">
            <span className="inline-block text-xs font-medium text-kuesa-green-dark bg-white px-3 py-1.5 rounded-full mb-4">
              News & Updates
            </span>
            <h1 className="text-3xl md:text-4xl font-semibold text-kuesa-text mb-4 max-w-2xl">
              What&apos;s happening at KUESA
            </h1>
            <p className="text-base text-kuesa-text-secondary leading-relaxed max-w-2xl">
              Announcements, recaps, and updates from across the Association.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-20">
          {articles.length === 0 ? (
            <div className="border border-dashed border-kuesa-green/40 rounded-2xl p-10 text-center text-sm text-kuesa-text-secondary">
              No news posted yet. Check back soon.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
                <Link
                  key={article._id}
                  href={`/news/${article.slug}`}
                  className="rounded-2xl overflow-hidden border border-black/5 hover:shadow-sm transition-shadow"
                >
                  {article.coverImage ? (
                    <img
                      src={`${API_URL}${article.coverImage}`}
                      alt={article.title}
                      className="w-full h-44 object-cover"
                    />
                  ) : (
                    <div className="w-full h-44 bg-kuesa-green-light" />
                  )}
                  <div className="p-5">
                    <div className="flex items-center gap-1.5 text-xs text-kuesa-text-secondary mb-2">
                      <Calendar className="w-3.5 h-3.5" strokeWidth={1.75} />
                      {new Date(article.publishedAt).toLocaleDateString("en-KE", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </div>
                    <div className="font-medium text-kuesa-text mb-2 line-clamp-2">
                      {article.title}
                    </div>
                    <p className="text-sm text-kuesa-text-secondary line-clamp-2">
                      {article.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
