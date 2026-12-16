import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ShopCatalogClient } from "@/components/shop/ShopCatalogClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const col = await prisma.collection.findUnique({ where: { slug } });
  if (!col) return { title: "Collection Not Found" };
  return {
    title: col.name,
    description: col.description || `Explore the ${col.name} by Luxeauric Atelier.`,
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = await prisma.collection.findUnique({ where: { slug } });
  if (!collection) notFound();

  return (
    <Suspense fallback={<div className="luxury-container py-20 text-center text-sm">Loading collection...</div>}>
      <ShopCatalogClient
        title={collection.name}
        subtitle={collection.description || "Curated Haute Parfumerie creations."}
        lockedCollection={collection.slug}
      />
    </Suspense>
  );
}
