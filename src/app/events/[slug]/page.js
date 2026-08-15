import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, Clock, MapPin, User, ArrowLeft, Link2 } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function getEvent(slug) {
  try {
    const res = await fetch(`${API_URL}/api/events/${slug}`, { cache: "no-store" });
    if (!res.ok) return null;
    const data = await res.json();
    return data.event;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) return { title: "Event | KUESA" };
  return { title: `${event.title} | KUESA` };
}

export default async function EventDetailPage({ params }) {
  const { slug } = await params;
  const event = await getEvent(slug);

  if (!event) notFound();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <article className="max-w-3xl mx-auto px-5 md:px-10 py-14 md:py-20">
          <Link
            href="/events"
            className="inline-flex items-center gap-1.5 text-sm text-kuesa-green-dark hover:underline mb-8"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
            Back to Events
          </Link>

          {event.theme && (
            <div className="text-sm font-medium text-kuesa-green-dark mb-2">{event.theme}</div>
          )}
          <h1 className="text-3xl md:text-4xl font-semibold text-kuesa-text mb-6">
            {event.title}
          </h1>

          {event.coverImage && (
            <img
              src={`${API_URL}${event.coverImage}`}
              alt={event.title}
              className="w-full h-64 md:h-96 object-cover rounded-2xl mb-8"
            />
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="flex items-center gap-3 bg-kuesa-green-light rounded-xl p-4">
              <Calendar className="w-4 h-4 text-kuesa-green-dark shrink-0" strokeWidth={1.75} />
              <div>
                <div className="text-xs text-kuesa-text-secondary">Date</div>
                <div className="text-sm font-medium text-kuesa-text">
                  {new Date(event.eventDate).toLocaleDateString("en-KE", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </div>
              </div>
            </div>

            {event.startTime && (
              <div className="flex items-center gap-3 bg-kuesa-green-light rounded-xl p-4">
                <Clock className="w-4 h-4 text-kuesa-green-dark shrink-0" strokeWidth={1.75} />
                <div>
                  <div className="text-xs text-kuesa-text-secondary">Time</div>
                  <div className="text-sm font-medium text-kuesa-text">
                    {event.startTime}
                    {event.endTime && ` – ${event.endTime}`}
                  </div>
                </div>
              </div>
            )}

            {event.location && (
              <div className="flex items-center gap-3 bg-kuesa-green-light rounded-xl p-4">
                <MapPin className="w-4 h-4 text-kuesa-green-dark shrink-0" strokeWidth={1.75} />
                <div>
                  <div className="text-xs text-kuesa-text-secondary">Location</div>
                  <div className="text-sm font-medium text-kuesa-text">{event.location}</div>
                </div>
              </div>
            )}

            {event.speakerName && (
              <div className="flex items-center gap-3 bg-kuesa-green-light rounded-xl p-4">
                <User className="w-4 h-4 text-kuesa-green-dark shrink-0" strokeWidth={1.75} />
                <div>
                  <div className="text-xs text-kuesa-text-secondary">Speaker</div>
                  <div className="text-sm font-medium text-kuesa-text">
                    {event.speakerName}
                    {event.speakerTitle && (
                      <span className="text-kuesa-text-secondary font-normal">
                        {" "}
                        — {event.speakerTitle}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="text-base text-kuesa-text leading-relaxed whitespace-pre-wrap mb-8">
            {event.description}
          </div>

          {event.meetingLink && (
            <a
              href={event.meetingLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium px-6 py-3 rounded-full bg-kuesa-green text-white hover:bg-kuesa-green-dark transition-colors"
            >
              <Link2 className="w-4 h-4" strokeWidth={1.75} />
              Join the event
            </a>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}
