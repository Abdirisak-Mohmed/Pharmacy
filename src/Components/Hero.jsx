import React from "react";
import { ShieldCheck, ChevronRight, Star } from "lucide-react";


/**
 * Page hero: headline + CTAs on the left, the "label-peel" prescription
 * card with the CapWheel signature element on the right.
 */
export default function Hero() {
  return (
    <section className="relative max-w-6xl mx-auto px-6 pt-14 pb-20 md:pt-20 md:pb-28 overflow-hidden">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#5B8A6E] mb-6">
            <ShieldCheck className="w-4 h-4" /> Licensed in all 50 states
          </span>
          <h1 className="font-display text-5xl md:text-6xl font-semibold leading-[1.05] tracking-tight mb-6">
            Your prescriptions,
            <br />
            <span className="italic text-[#C75D3A]">measured exactly,</span>
            <br />
            filled fast.
          </h1>
          <p className="font-body text-base md:text-lg text-[#1F3D2B]/70 max-w-md mb-8 leading-relaxed">
            SHAAFI is a neighborhood pharmacy with same-day fills, real
            pharmacists on the phone, and free delivery within 5 miles — no
            app required.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#refill"
              className="font-body text-sm font-semibold px-7 py-3.5 rounded-full bg-[#1F3D2B] text-[#F7F3EC] hover:bg-[#16291D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C75D3A] focus-visible:outline-offset-2 transition-colors inline-flex items-center gap-2"
            >
              Transfer your prescription <ChevronRight className="w-4 h-4" />
            </a>
            <a
              href="#locations"
              className="font-body text-sm font-semibold px-7 py-3.5 rounded-full border border-[#1F3D2B]/25 text-[#1F3D2B] hover:bg-[#1F3D2B]/5 transition-colors"
            >
              Find a location
            </a>
          </div>

          <div className="mt-10 flex items-center gap-6">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-full border-2 border-[#F7F3EC] bg-[#5B8A6E]/30"
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-[#C75D3A]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <p className="font-mono text-xs text-[#1F3D2B]/60 mt-1">
                4.9 / 5 — 2,400+ reviews
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
