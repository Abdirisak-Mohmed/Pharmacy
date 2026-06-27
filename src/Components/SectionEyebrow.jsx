import React from "react";

/**
 * Small uppercase label + trailing dotted "blister pack" rule.
 * Used to open every major section.
 */
export default function SectionEyebrow({ children }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="font-mono text-xs tracking-[0.25em] uppercase text-[#C75D3A]">
        {children}
      </span>
      <div className="flex-1 blister-rule text-[#1F3D2B]" />
    </div>
  );
}
