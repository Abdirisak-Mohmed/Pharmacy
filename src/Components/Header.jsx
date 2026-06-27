import React, { useState, useEffect } from "react";
import { Pill, Menu, X } from "lucide-react";
import { NAV_LINKS } from "../theme";

/**
 * Sticky site header with desktop nav, CTA, and a mobile slide-down menu.
 */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#F7F3EC]/95 backdrop-blur-sm shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#1F3D2B] flex items-center justify-center">
            <Pill className="w-4 h-4 text-[#F7F3EC]" strokeWidth={2} />
          </div>
          <span className="font-display text-lg font-semibold tracking-tight">
            SHAAFI&nbsp;Pharmacy
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
              className="font-body text-sm font-medium text-[#1F3D2B]/75 hover:text-[#1F3D2B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C75D3A] focus-visible:outline-offset-2 rounded transition-colors"
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#refill"
            className="font-body text-sm font-semibold px-5 py-2.5 rounded-full bg-[#1F3D2B] text-[#F7F3EC] hover:bg-[#16291D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C75D3A] focus-visible:outline-offset-2 transition-colors"
          >
            Refill a prescription
          </a>
        </div>

        <button
          className="md:hidden p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C75D3A] rounded"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#F7F3EC] border-t border-[#1F3D2B]/10 px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
              className="font-body text-sm font-medium text-[#1F3D2B]/80"
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
          <a
            href="#refill"
            className="font-body text-sm font-semibold px-5 py-2.5 rounded-full bg-[#1F3D2B] text-[#F7F3EC] text-center"
            onClick={() => setMenuOpen(false)}
          >
            Refill a prescription
          </a>
        </div>
      )}
    </header>
  );
}
