import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Mail,
  Phone,
  MessageCircle,
  Music2,
} from "lucide-react";
import XIcon from "@/components/icons/XIcon";
import InstagramIcon from "@/components/icons/InstagramIcon";
import LinkedInIcon from "@/components/icons/LinkedInIcon";

export const metadata = {
  title: "Contact | KUESA",
  description: "Get in touch with KUESA — email, phone, and social media.",
};

const socials = [
  {
    name: "WhatsApp Channel",
    icon: MessageCircle,
    href: "https://whatsapp.com/channel/0029VaZYALVJJhzYbu3pRW2k",
    handle: "Follow our channel",
  },
  {
    name: "X (Twitter)",
    icon: XIcon,
    href: "https://x.com/kuesaku?t=1k6M58WaatA1oBbHLkOEdw&s=08",
    handle: "@kuesaku",
  },
  {
    name: "Instagram",
    icon: InstagramIcon,
    href: "https://www.instagram.com/kuesaku?igsh=MzZkdXBqbjljaWli",
    handle: "@kuesaku",
  },
  {
    name: "LinkedIn",
    icon: LinkedInIcon,
    href: "https://www.linkedin.com/company/kenyatta-university-economics-students-association-kuesa",
    handle: "KUESA",
  },
  {
    name: "TikTok",
    icon: Music2,
    href: "https://www.tiktok.com/@kuesa_ku?_t=8nqkutiHL5Z&_r=1",
    handle: "@kuesa_ku",
  },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="bg-kuesa-green-light">
          <div className="max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-20">
            <span className="inline-block text-xs font-medium text-kuesa-green-dark bg-white px-3 py-1.5 rounded-full mb-4">
              Contact
            </span>
            <h1 className="text-3xl md:text-4xl font-semibold text-kuesa-text mb-4 max-w-2xl">
              Get in touch with KUESA
            </h1>
            <p className="text-base text-kuesa-text-secondary leading-relaxed max-w-2xl">
              Reach out by email or phone, or follow us on social media for
              the latest updates.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <a
              href="mailto:kuesa.ku@gmail.com"
              className="flex items-center gap-4 rounded-2xl border border-black/5 p-6 hover:shadow-sm transition-shadow"
            >
              <div className="w-11 h-11 rounded-xl bg-kuesa-green-light flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-kuesa-green-dark" strokeWidth={1.75} />
              </div>
              <div>
                <div className="text-xs text-kuesa-text-secondary">Email</div>
                <div className="text-sm font-medium text-kuesa-text">kuesa.ku@gmail.com</div>
              </div>
            </a>

            <a
              href="tel:+254715439566"
              className="flex items-center gap-4 rounded-2xl border border-black/5 p-6 hover:shadow-sm transition-shadow"
            >
              <div className="w-11 h-11 rounded-xl bg-kuesa-green-light flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-kuesa-green-dark" strokeWidth={1.75} />
              </div>
              <div>
                <div className="text-xs text-kuesa-text-secondary">Phone</div>
                <div className="text-sm font-medium text-kuesa-text">0715 439566</div>
              </div>
            </a>
          </div>

          <div className="mb-4">
            <h2 className="text-lg font-medium text-kuesa-text mb-4">Follow us</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-black/5 p-6 hover:shadow-sm transition-shadow"
                >
                  <div className="w-11 h-11 rounded-xl bg-kuesa-green-light flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-kuesa-green-dark" strokeWidth={1.75} />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-kuesa-text">{social.name}</div>
                    <div className="text-xs text-kuesa-text-secondary">{social.handle}</div>
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
