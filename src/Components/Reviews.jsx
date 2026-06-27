import React from "react";
import { Star } from "lucide-react";
import SectionEyebrow from "./SectionEyebrow";
import { REVIEWS } from "../theme";

/**
 * Customer review cards.
 */
export default function Reviews() {
  return (
    <section id="reviews" className="max-w-6xl mx-auto px-6 py-24">
      <SectionEyebrow>From the counter</SectionEyebrow>
      <h2 className="font-display text-3xl md:text-4xl font-semibold mb-12 max-w-xl">
        People notice when their pharmacist remembers their name.
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {REVIEWS.map((r) => (
          <div
            key={r.name}
            className="bg-[#FBF8F1] border border-[#1F3D2B]/10 rounded-2xl p-7"
          >
            <div className="flex items-center gap-1 text-[#C75D3A] mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <p className="font-display text-base italic leading-relaxed mb-5 text-[#1F3D2B]/90">
              "{r.quote}"
            </p>
            <p className="font-mono text-xs uppercase tracking-wider text-[#1F3D2B]/50">
              {r.name} · {r.tag}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
