import React from "react";
import { Pill, Syringe, Stethoscope, FlaskConical, Truck, Phone } from "lucide-react";
import SectionEyebrow from "./SectionEyebrow";
import ServiceCard from "./ServiceCard";

const SERVICES = [
  {
    icon: Pill,
    capColor: "#C75D3A",
    title: "Prescription refills",
    desc: "Transfer from any pharmacy in one call. Most refills are ready in under 30 minutes.",
    dose: "daily",
  },
  {
    icon: Syringe,
    capColor: "#5B8A6E",
    title: "Vaccinations",
    desc: "Flu, shingles, RSV, and travel vaccines — walk in, no appointment needed.",
    dose: "annual",
  },
  {
    icon: Stethoscope,
    capColor: "#1F3D2B",
    title: "Health screenings",
    desc: "Blood pressure, cholesterol, and A1C checks while you wait for your fill.",
    dose: "quarterly",
  },
  {
    icon: FlaskConical,
    capColor: "#C75D3A",
    title: "Compounding",
    desc: "Custom-dosed medications for kids, pets, and patients who need alternatives.",
    dose: "as needed",
  },
  {
    icon: Truck,
    capColor: "#5B8A6E",
    title: "Free local delivery",
    desc: "Same-day delivery within 5 miles, every day we're open — no minimum order.",
    dose: "daily",
  },
  {
    icon: Phone,
    capColor: "#1F3D2B",
    title: "Pharmacist consults",
    desc: "Talk through interactions, side effects, or dosing with a licensed pharmacist.",
    dose: "on call",
  },
];

/**
 * "What we fill" — grid of color-coded service cards.
 */
export default function Services() {
  return (
    <section id="services" className="max-w-6xl mx-auto px-6 py-24">
      <SectionEyebrow>What we fill</SectionEyebrow>
      <h2 className="font-display text-3xl md:text-4xl font-semibold mb-12 max-w-xl">
        Every bottle is color-coded to how soon you need it.
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
    </section>
  );
}
