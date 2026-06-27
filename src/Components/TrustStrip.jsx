import React from "react";
import { Clock, Truck, ShieldCheck, Phone } from "lucide-react";

/**
 * Thin band of quick trust signals (hours, delivery, compliance, support).
 */
export default function TrustStrip() {
  return (
    <section className="border-y border-[#1F3D2B]/10 bg-[#EFE9DA]">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-6 font-mono text-xs uppercase tracking-wider text-[#1F3D2B]/60">
        <span className="flex items-center gap-2">
          <Clock className="w-4 h-4" /> Open 8am – 10pm daily
        </span>
        <span className="flex items-center gap-2">
          <Truck className="w-4 h-4" /> Free same-day delivery
        </span>
        <span className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4" /> HIPAA-compliant records
        </span>
        <span className="flex items-center gap-2">
          <Phone className="w-4 h-4" /> Pharmacist on call 24/7
        </span>
      </div>
    </section>
  );
}
