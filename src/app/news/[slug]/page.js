import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, User, ArrowLeft } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function getArticle(slug) {
  try {
    const res = await fetch(`${API_URL}/api/news/${slug}`, { cache: "no-store" });
    if (!res.ok) return null;
    const data = await res.json();
    return data.article;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return { title: "News | KUESA" };
  return {
    title: `${article.title} | KUESA`,
    description: article.summary,
  };
}

export default async function NewsArticlePage({ params }) {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) notFound();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <article className="max-w-3xl mx-auto px-5 md:px-10 py-14 md:py-20">
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 text-sm text-kuesa-green-dark hover:underline mb-8"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
            Back to News
          </Link>

          <h1 className="text-3xl md:text-4xl font-semibold text-kuesa-text mb-4">
            {article.title}
          </h1>

          <div className="flex items-center gap-4 text-sm text-kuesa-text-secondary mb-8">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" strokeWidth={1.75} />
              {new Date(article.publishedAt).toLocaleDateString("en-KE", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4" strokeWidth={1.75} />
              {article.authorName}
            </span>
          </div>

          {article.coverImage && (
            <img
              src={`${API_URL}${article.coverImage}`}
              alt={article.title}
              className="w-full h-64 md:h-96 object-cover rounded-2xl mb-8"
            />
          )}

          <div className="text-base text-kuesa-text leading-relaxed whitespace-pre-wrap">
            {article.content}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
