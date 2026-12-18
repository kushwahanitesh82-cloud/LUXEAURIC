import React from "react";
import type { Metadata } from "next";
import { AboutContent } from "@/components/about/AboutContent";

export const metadata: Metadata = {
  title: "About Luxeauric Atelier | Our Heritage & Craftsmanship",
  description:
    "Discover the philosophy behind Luxeauric Atelier — 90-day slow maceration, Grasse extraction, and heirloom Indian botanicals.",
};

export default function AboutPage() {
  return <AboutContent />;
}
