import React from "react";
import { ChevronRight } from "lucide-react";

/**
 * A single service offering, color-coded like a pharmacy bottle cap.
 *
 * @param {React.ComponentType} icon - lucide-react icon component
 * @param {string} capColor - hex color for the icon badge
 * @param {string} title
 * @param {string} desc
 * @param {string} dose - small mono label, e.g. "daily", "as needed"
 */
export default function ServiceCard({ icon: Icon, capColor, title, desc, dose }) {
  return (
    <div className="group relative bg-[#FBF8F1] border border-[#1F3D2B]/10 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_-12px_rgba(31,61,43,0.35)]">
      <div className="flex items-start justify-between mb-5">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center label-card"
          style={{ backgroundColor: capColor }}
        >
          <Icon className="w-5 h-5 text-[#FBF8F1]" strokeWidth={1.75} />
        </div>
        <span className="font-mono text-[11px] text-[#1F3D2B]/40 uppercase tracking-wider">
          {dose}
        </span>
      </div>
      <h3 className="font-display text-xl font-semibold text-[#1F3D2B] mb-2">
        {title}
      </h3>
      <p className="font-body text-sm text-[#1F3D2B]/70 leading-relaxed mb-4">
        {desc}
      </p>
      <button className="font-body text-sm font-semibold text-[#C75D3A] inline-flex items-center gap-1 group-hover:gap-2 transition-all">
        Learn more <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
