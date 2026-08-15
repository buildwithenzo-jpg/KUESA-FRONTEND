import { Mail, MapPin } from "lucide-react";
import XIcon from "./icons/XIcon";
import InstagramIcon from "./icons/InstagramIcon";
import LinkedInIcon from "./icons/LinkedInIcon";

const socials = [
  { icon: LinkedInIcon, href: "https://www.linkedin.com/company/kenyatta-university-economics-students-association-kuesa", label: "LinkedIn" },
  { icon: XIcon, href: "https://x.com/kuesaku?t=1k6M58WaatA1oBbHLkOEdw&s=08", label: "X" },
  { icon: InstagramIcon, href: "https://www.instagram.com/kuesaku?igsh=MzZkdXBqbjljaWli", label: "Instagram" },
];

export default function TopBar() {
  return (
    <div className="bg-kuesa-green-dark text-white/90">
      <div className="max-w-7xl mx-auto px-5 md:px-10 h-9 flex items-center justify-between text-xs">
        <div className="flex items-center gap-5">
          <a href="mailto:kuesa.ku@gmail.com" className="hidden sm:flex items-center gap-1.5 hover:text-white transition-colors">
            <Mail className="w-3.5 h-3.5" strokeWidth={1.75} />
            kuesa.ku@gmail.com
          </a>
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" strokeWidth={1.75} />
            Kenyatta University, Nairobi, Kenya
          </span>
        </div>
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
                className="hover:text-kuesa-green transition-colors"
              >
                <Icon className="w-3.5 h-3.5" strokeWidth={1.75} />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
