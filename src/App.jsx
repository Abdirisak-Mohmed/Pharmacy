import React from "react";
import { FontStyles } from "./style/fonts";
import Header from "./Components/Header";
import Hero from "./Components/Hero";
import TrustStrip from "./Components/TrustStrip";
import Services from "./Components/Services";
import HowItWorks from "./Components/HowItWorks";
import Reviews from "./Components/Reviews";

import Footer from "./Components/Footer";

/**
 * Meridian Apothecary — pharmacy landing page.
 * Apothecary design system: label-peel hero, color-coded service caps,
 * blister-pack dividers. See /theme.js for tokens and copy data.
 */
export default function PharmacyLandingPage() {
  return (
    <div className="font-body bg-[#F7F3EC] text-[#1F3D2B] min-h-screen">
      <FontStyles />
      <Header />
      <Hero />
      <TrustStrip />
      <Services />
      <HowItWorks />
      <Reviews />
      
      <Footer />
    </div>
  );
}
