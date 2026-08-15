import Link from "next/link";
import { MapPin, Clock, Calendar, ArrowRight } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function getUpcomingEvents() {
  try {
    const res = await fetch(`${API_URL}/api/events`, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.upcoming || []).slice(0, 3);
  } catch {
    return [];
  }
}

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

export default async function EventsNews() {
  const [events, articles] = await Promise.all([getUpcomingEvents(), getLatestArticles()]);

  return (
    <section className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-6">
        {/* Upcoming Events */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-kuesa-text">Upcoming Events</h2>
            <Link
              href="/events"
              className="flex items-center gap-1 text-xs font-medium text-kuesa-green hover:underline"
            >
              View All Events
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
            </Link>
          </div>

          {events.length === 0 ? (
            <div className="kuesa-card p-8 text-center text-sm text-kuesa-text-secondary">
              No upcoming events right now.
            </div>
          ) : (
            <div className="space-y-4">
              {events.map((event) => {
                const date = new Date(event.eventDate);
                return (
                  <Link
                    key={event._id}
                    href={`/events/${event.slug}`}
                    className="kuesa-card flex gap-4 p-4"
                  >
                    <div className="w-14 h-14 rounded-xl bg-kuesa-green-pale flex flex-col items-center justify-center shrink-0">
                      <div className="text-[10px] font-medium text-kuesa-green uppercase">
                        {date.toLocaleDateString("en-KE", { month: "short" })}
                      </div>
                      <div className="text-lg font-bold text-kuesa-green-dark leading-none">
                        {date.getDate()}
                      </div>
                    </div>
                    <div className="min-w-0 flex-1">
                      {event.theme && (
                        <div className="text-[10px] font-semibold text-kuesa-green uppercase tracking-wide mb-1">
                          {event.theme}
                        </div>
                      )}
                      <div className="font-medium text-kuesa-text text-sm mb-1.5 line-clamp-1">
                        {event.title}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-kuesa-text-muted">
                        {event.location && (
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" strokeWidth={1.75} />
                            {event.location}
                          </span>
                        )}
                        {event.startTime && (
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" strokeWidth={1.75} />
                            {event.startTime}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* News & Updates */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-kuesa-text">News & Updates</h2>
            <Link
              href="/news"
              className="flex items-center gap-1 text-xs font-medium text-kuesa-green hover:underline"
            >
              View All News
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
            </Link>
          </div>

          {articles.length === 0 ? (
            <div className="kuesa-card p-8 text-center text-sm text-kuesa-text-secondary">
              No news posted yet.
            </div>
          ) : (
            <div className="space-y-4">
              {/* Featured first article */}
              <Link href={`/news/${articles[0].slug}`} className="kuesa-card overflow-hidden block">
                {articles[0].coverImage ? (
                  <img
                    src={`${API_URL}${articles[0].coverImage}`}
                    alt={articles[0].title}
                    className="w-full h-40 object-cover"
                  />
                ) : (
                  <div className="w-full h-40 bg-kuesa-green-pale" />
                )}
                <div className="p-4">
                  <div className="flex items-center gap-1.5 text-[10px] font-medium text-kuesa-green uppercase tracking-wide mb-2">
                    <Calendar className="w-3 h-3" strokeWidth={1.75} />
                    {new Date(articles[0].publishedAt).toLocaleDateString("en-KE", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </div>
                  <div className="font-medium text-kuesa-text text-sm mb-1.5 line-clamp-2">
                    {articles[0].title}
                  </div>
                  <p className="text-xs text-kuesa-text-secondary line-clamp-2">
                    {articles[0].summary}
                  </p>
                </div>
              </Link>

              {/* Remaining articles as compact rows */}
              {articles.slice(1, 3).map((article) => (
                <Link
                  key={article._id}
                  href={`/news/${article.slug}`}
                  className="kuesa-card flex gap-3 p-3"
                >
                  {article.coverImage ? (
                    <img
                      src={`${API_URL}${article.coverImage}`}
                      alt={article.title}
                      className="w-16 h-16 rounded-lg object-cover shrink-0"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-lg bg-kuesa-green-pale shrink-0" />
                  )}
                  <div className="min-w-0">
                    <div className="text-[10px] text-kuesa-text-muted mb-1">
                      {new Date(article.publishedAt).toLocaleDateString("en-KE", {
                        day: "numeric",
                        month: "short",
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
      </div>
    </section>
  );
}
