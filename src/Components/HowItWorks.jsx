import React from "react";
import SectionEyebrow from "./SectionEyebrow";
import { HOW_IT_WORKS_STEPS } from "../theme";

/**
 * Three-step transfer process, on a dark green band for contrast.
 */
export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-[#1F3D2B] text-[#F7F3EC] py-24">
      <div className="max-w-6xl mx-auto px-6">
        <SectionEyebrow>
          <span className="text-[#E8DFC8]">How a transfer works</span>
        </SectionEyebrow>
        <h2 className="font-display text-3xl md:text-4xl font-semibold mb-14 max-w-xl">
          Three steps, one phone call.
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {HOW_IT_WORKS_STEPS.map((step, i) => (
            <div key={step.title} className="relative pl-0">
              <span className="font-mono text-5xl font-medium text-[#5B8A6E]/40 block mb-4">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-xl font-semibold mb-2">
                {step.title}
              </h3>
              <p className="font-body text-sm text-[#F7F3EC]/65 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
