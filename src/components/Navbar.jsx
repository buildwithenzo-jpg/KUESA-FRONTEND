"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import TopBar from "./TopBar";
import AnimatedLogo from "./AnimatedLogo";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About KUESA", href: "/about" },
  { label: "Leadership", href: "/leadership" },
  { label: "Departments", href: "/departments" },
  { label: "Events", href: "/events" },
  { label: "News & Updates", href: "/news" },
  { label: "Contact", href: "/contact" },
  { label: "Impact", href: "/impact" },
  { label: "Partners", href: "/partners" },
  { label: "Resources", href: "/resources" },
];

const portalLinks = [
  { label: "Member Dashboard", href: "/member-dashboard" },
  { label: "Alumni Dashboard", href: "/alumni-dashboard" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50">
      <TopBar />
      <div className="bg-kuesa-white border-b border-black/5 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
        <div className="max-w-7xl mx-auto px-5 md:px-10 h-[68px] flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 min-w-0">
            <AnimatedLogo className="relative w-10 h-10 shrink-0" />
            <div className="min-w-0">
              <div className="font-semibold text-kuesa-text leading-tight">KUESA</div>
              <div className="hidden sm:block text-[11px] text-kuesa-text-secondary leading-tight truncate">
                Kenyatta University Economics Students Association
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 text-sm text-kuesa-text">
            {navLinks.slice(0, 7).map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 transition-colors ${
                    isActive
                      ? "text-kuesa-green-dark font-medium"
                      : "hover:text-kuesa-green-dark"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute left-0 -bottom-0.5 w-full h-0.5 bg-kuesa-green rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <div
              className="relative"
              onMouseEnter={() => setPortalOpen(true)}
              onMouseLeave={() => setPortalOpen(false)}
            >
              <button
                onClick={() => setPortalOpen((open) => !open)}
                className="flex items-center gap-1 text-sm font-medium px-4 py-2 rounded-full border border-kuesa-green text-kuesa-green-dark hover:bg-kuesa-green-light transition-colors"
              >
                Portals
                <ChevronDown className="w-3.5 h-3.5" strokeWidth={2} />
              </button>

              {portalOpen && (
                <div className="absolute right-0 top-full pt-2 w-52">
                  <div className="bg-white border border-black/5 rounded-xl shadow-lg py-2">
                    {portalLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="block px-4 py-2 text-sm text-kuesa-text hover:bg-kuesa-green-light hover:text-kuesa-green-dark transition-colors"
                        onClick={() => setPortalOpen(false)}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/partner-with-us"
              className="text-sm font-medium px-4 py-2 rounded-full bg-kuesa-green text-white hover:bg-kuesa-green-dark hover:shadow-md transition-all"
            >
              Partner With Us
            </Link>
          </div>

          <button
            className="lg:hidden text-kuesa-text"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="lg:hidden border-t border-black/5 px-5 py-4 flex flex-col gap-3 bg-kuesa-white">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-kuesa-text py-1"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex flex-col gap-2 pt-3 border-t border-black/5 mt-2">
            <div className="text-xs font-medium text-kuesa-text-secondary px-1 mb-1">Portals</div>
            {portalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-center px-4 py-2 rounded-full border border-kuesa-green text-kuesa-green-dark"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/partner-with-us"
              className="text-sm font-medium text-center px-4 py-2 rounded-full bg-kuesa-green text-white"
              onClick={() => setMenuOpen(false)}
            >
              Partner With Us
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
