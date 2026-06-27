import React from "react";
import { Pill } from "lucide-react";

/**
 * Site footer with brand mark, legal line, and link group.
 */
export default function Footer() {
  return (
    <footer className="border-t border-[#1F3D2B]/10 bg-[#EFE9DA]">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-[#1F3D2B] flex items-center justify-center">
            <Pill className="w-3.5 h-3.5 text-[#F7F3EC]" strokeWidth={2} />
          </div>
          <span className="font-display text-base font-semibold">
            SHAAFI Pharmacy
          </span>
        </div>
        <p className="font-mono text-xs text-[#1F3D2B]/50 text-center">
          © 2026 SHAAFI Pharmacy. Licensed pharmacy. Not a substitute for
          emergency care.
        </p>
        <div className="flex gap-5 font-body text-sm text-[#1F3D2B]/70">
          <a href="#" className="hover:text-[#1F3D2B]">Privacy</a>
          <a href="#" className="hover:text-[#1F3D2B]">Terms</a>
          <a href="#" className="hover:text-[#1F3D2B]">Contact</a>
        </div>
      </div>
    </footer>
  );
}
