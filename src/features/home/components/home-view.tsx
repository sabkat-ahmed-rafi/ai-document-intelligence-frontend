import React from "react";
import { HomeNavbar } from "./home-navbar";
import { HomeHero } from "./home-hero";
import { HomeFeatures } from "./home-features";
import { HomeHowItWorks } from "./home-how-it-works";
import { HomeCta } from "./home-cta";

export function HomeView() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-900 dark:bg-[#0C0A09] dark:text-stone-100 flex flex-col">
      <HomeNavbar />
      <main className="flex-1">
        <HomeHero />
        <HomeFeatures />
        <HomeHowItWorks />
        <HomeCta />
      </main>
    </div>
  );
}
