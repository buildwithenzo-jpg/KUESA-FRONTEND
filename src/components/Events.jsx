import Link from "next/link";
import ComingSoonCard from "./ComingSoonCard";
import { Calendar, Clock, MapPin } from "lucide-react";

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

export default async function Events() {
  const events = await getUpcomingEvents();

  return (
    <section className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-20">
      <div className="flex items-center justify-between mb-10">
        <div>
          <span className="inline-block text-xs font-medium text-kuesa-green-dark bg-kuesa-green-light px-3 py-1.5 rounded-full mb-4">
            Events
          </span>
          <h2 className="text-2xl md:text-3xl font-semibold text-kuesa-text">
            Upcoming events
          </h2>
        </div>
        <Link
          href="/events"
          className="hidden md:block text-sm font-medium text-kuesa-green-dark hover:underline"
        >
          View all events →
        </Link>
      </div>

      {events.length === 0 ? (
        <ComingSoonCard label="Upcoming events" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {events.map((event) => (
            <Link
              key={event._id}
              href={`/events/${event.slug}`}
              className="rounded-2xl overflow-hidden border border-black/5 hover:shadow-sm transition-shadow"
            >
              {event.coverImage ? (
                <img
                  src={`${API_URL}${event.coverImage}`}
                  alt={event.title}
                  className="w-full h-40 object-cover"
                />
              ) : (
                <div className="w-full h-40 bg-kuesa-green-light" />
              )}
              <div className="p-5">
                {event.theme && (
                  <div className="text-xs font-medium text-kuesa-green-dark mb-1">
                    {event.theme}
                  </div>
                )}
                <div className="font-medium text-kuesa-text text-sm mb-3 line-clamp-2">
                  {event.title}
                </div>
                <div className="space-y-1 text-xs text-kuesa-text-secondary">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" strokeWidth={1.75} />
                    {new Date(event.eventDate).toLocaleDateString("en-KE", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </div>
                  {event.startTime && (
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" strokeWidth={1.75} />
                      {event.startTime}
                    </div>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
