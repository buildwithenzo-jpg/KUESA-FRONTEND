import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, MessageCircle, Music2 } from "lucide-react";
import XIcon from "./icons/XIcon";
import InstagramIcon from "./icons/InstagramIcon";
import LinkedInIcon from "./icons/LinkedInIcon";

const socials = [
  { icon: LinkedInIcon, href: "https://www.linkedin.com/company/kenyatta-university-economics-students-association-kuesa", label: "LinkedIn" },
  { icon: XIcon, href: "https://x.com/kuesaku?t=1k6M58WaatA1oBbHLkOEdw&s=08", label: "X (Twitter)" },
  { icon: InstagramIcon, href: "https://www.instagram.com/kuesaku?igsh=MzZkdXBqbjljaWli", label: "Instagram" },
  { icon: MessageCircle, href: "https://whatsapp.com/channel/0029VaZYALVJJhzYbu3pRW2k", label: "WhatsApp" },
  { icon: Music2, href: "https://www.tiktok.com/@kuesa_ku?_t=8nqkutiHL5Z&_r=1", label: "TikTok" },
];

const columns = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "About KUESA", href: "/about" },
      { label: "Leadership", href: "/leadership" },
      { label: "Departments", href: "/departments" },
      { label: "Events", href: "/events" },
      { label: "News & Updates", href: "/news" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Research", href: "/resources" },
      { label: "Publications", href: "/resources" },
      { label: "Student Portal", href: "/member-dashboard" },
      { label: "Impact", href: "/impact" },
      { label: "Partners", href: "/partners" },
    ],
  },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#002d1b" }} className="text-white/85">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-18">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <Image
                src="/kuesa-logo.png"
                alt="KUESA logo"
                width={32}
                height={32}
                className="w-8 h-8 object-contain"
              />
              <span className="font-semibold text-white">KUESA</span>
            </div>
            <p className="text-sm text-white/65 leading-relaxed mb-5 max-w-xs">
              Empowering students. Advancing economic knowledge. Building
              leaders who will shape Kenya&apos;s economic future.
            </p>
            <div className="flex items-center gap-3">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-kuesa-green-accent hover:text-kuesa-green-dark transition-colors"
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.75} />
                  </a>
                );
              })}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <div className="text-sm font-semibold text-white mb-4">{col.title}</div>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/65 hover:text-kuesa-green-accent transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Us */}
          <div>
            <div className="text-sm font-semibold text-white mb-4">Contact Us</div>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-white/65">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.75} />
                <span>Kenyatta University, Nairobi, Kenya</span>
              </li>
              <li>
                <a
                  href="mailto:kuesa.ku@gmail.com"
                  className="flex items-center gap-2 text-sm text-white/65 hover:text-kuesa-green-accent transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  kuesa.ku@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+254715439566"
                  className="flex items-center gap-2 text-sm text-white/65 hover:text-kuesa-green-accent transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  0715 439566
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-xs text-white/50 flex flex-col md:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} KUESA. All Rights Reserved.</span>
          <div className="flex gap-4">
            <span>Privacy Policy</span>
            <span>Terms of Use</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
