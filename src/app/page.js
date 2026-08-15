import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import QuickAccess from "@/components/QuickAccess";
import StatsStrip from "@/components/StatsStrip";
import AboutPreview from "@/components/AboutPreview";
import Departments from "@/components/Departments";
import EventsNews from "@/components/EventsNews";
import LeadershipPreview from "@/components/LeadershipPreview";
import Partners from "@/components/Partners";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <QuickAccess />
        <StatsStrip />
        <AboutPreview />
        <Departments />
        <EventsNews />
        <LeadershipPreview />
        <Partners />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
