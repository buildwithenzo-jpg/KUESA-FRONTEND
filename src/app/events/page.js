import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, Clock, MapPin } from "lucide-react";

export const metadata = {
  title: "Events | KUESA",
  description: "Upcoming and past events from KUESA.",
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function getEvents() {
  try {
    const res = await fetch(`${API_URL}/api/events`, { cache: "no-store" });
    if (!res.ok) return { upcoming: [], past: [] };
    return res.json();
  } catch {
    return { upcoming: [], past: [] };
  }
}

function EventCard({ event }) {
  return (
    <Link
      href={`/events/${event.slug}`}
      className="rounded-2xl overflow-hidden border border-black/5 hover:shadow-sm transition-shadow block"
    >
      {event.coverImage ? (
        <img
          src={`${API_URL}${event.coverImage}`}
          alt={event.title}
          className="w-full h-44 object-cover"
        />
      ) : (
        <div className="w-full h-44 bg-kuesa-green-light" />
      )}
      <div className="p-5">
        {event.theme && (
          <div className="text-xs font-medium text-kuesa-green-dark mb-1">{event.theme}</div>
        )}
        <div className="font-medium text-kuesa-text mb-3 line-clamp-2">{event.title}</div>
        <div className="space-y-1.5 text-xs text-kuesa-text-secondary">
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
              {event.endTime && ` – ${event.endTime}`}
            </div>
          )}
          {event.location && (
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" strokeWidth={1.75} />
              {event.location}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}

export default async function EventsPage() {
  const { upcoming = [], past = [] } = await getEvents();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="bg-kuesa-green-light">
          <div className="max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-20">
            <span className="inline-block text-xs font-medium text-kuesa-green-dark bg-white px-3 py-1.5 rounded-full mb-4">
              Events
            </span>
            <h1 className="text-3xl md:text-4xl font-semibold text-kuesa-text mb-4 max-w-2xl">
              Upcoming and past KUESA events
            </h1>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-20">
          <h2 className="text-xl font-semibold text-kuesa-text mb-6">Upcoming</h2>
          {upcoming.length === 0 ? (
            <div className="border border-dashed border-kuesa-green/40 rounded-2xl p-10 text-center text-sm text-kuesa-text-secondary mb-16">
              No upcoming events right now. Check back soon.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {upcoming.map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          )}

          {past.length > 0 && (
            <>
              <h2 className="text-xl font-semibold text-kuesa-text mb-6">Past events</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {past.map((event) => (
                  <EventCard key={event._id} event={event} />
                ))}
              </div>
            </>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
