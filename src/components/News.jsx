import Link from "next/link";
import ComingSoonCard from "./ComingSoonCard";
import { Calendar } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function getLatestArticles() {
  try {
    const res = await fetch(`${API_URL}/api/news?limit=3`, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return data.articles || [];
  } catch {
    return [];
  }
}

export default async function News() {
  const articles = await getLatestArticles();

  return (
    <section className="bg-kuesa-green-light">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <span className="inline-block text-xs font-medium text-kuesa-green-dark bg-white px-3 py-1.5 rounded-full mb-4">
              News & Updates
            </span>
            <h2 className="text-2xl md:text-3xl font-semibold text-kuesa-text">
              Latest from KUESA
            </h2>
          </div>
          <Link
            href="/news"
            className="hidden md:block text-sm font-medium text-kuesa-green-dark hover:underline"
          >
            View all news →
          </Link>
        </div>

        {articles.length === 0 ? (
          <div className="bg-white rounded-2xl">
            <ComingSoonCard label="News and updates" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {articles.map((article) => (
              <Link
                key={article._id}
                href={`/news/${article.slug}`}
                className="bg-white rounded-2xl overflow-hidden hover:shadow-sm transition-shadow"
              >
                {article.coverImage ? (
                  <img
                    src={`${API_URL}${article.coverImage}`}
                    alt={article.title}
                    className="w-full h-36 object-cover"
                  />
                ) : (
                  <div className="w-full h-36 bg-kuesa-green-light" />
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
                  <div className="font-medium text-kuesa-text text-sm line-clamp-2">
                    {article.title}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
