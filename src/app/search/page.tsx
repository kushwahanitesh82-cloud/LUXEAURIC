import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalogClient } from "@/components/shop/ShopCatalogClient";

export const metadata: Metadata = {
  title: "Search Fragrances",
  description: "Search Luxeauric Atelier's collection by perfume name, raw botanical note, or olfactory family.",
};

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="luxury-container py-20 text-center text-sm">Searching archive...</div>}>
      <ShopCatalogClient
        title="Search Results"
        subtitle="Explore fragrances matching your scent notes, mood, or title."
      />
    </Suspense>
  );
}
