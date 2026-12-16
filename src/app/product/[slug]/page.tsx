import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { parseProductImages } from "@/lib/pricing";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product) return { title: "Fragrance Not Found" };

  const images = parseProductImages(product.images);
  const rawTitle = product.seoTitle || `${product.name} — ${product.fragranceFamily} Extrait`;
  const cleanTitle = rawTitle.replace(/\s*\|\s*Luxeauric Atelier\s*$/i, "");
  return {
    title: cleanTitle,
    description: product.seoDescription || product.description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: cleanTitle,
      description: product.seoDescription || product.description,
      images: [{ url: images[0], alt: product.name }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      variants: { orderBy: { sizeMl: "asc" } },
      category: true,
      collection: true,
      reviews: { where: { isApproved: true }, orderBy: { createdAt: "desc" } },
    },
  });

  if (!product) notFound();

  const [related, fbt] = await Promise.all([
    prisma.product.findMany({
      where: {
        id: { not: product.id },
        isActive: true,
        OR: [
          { fragranceFamily: product.fragranceFamily },
          { gender: product.gender },
        ],
      },
      include: { variants: { orderBy: { sizeMl: "asc" } } },
      take: 4,
    }),
    prisma.product.findMany({
      where: {
        id: { not: product.id },
        isActive: true,
        isBestSeller: true,
      },
      include: { variants: { orderBy: { sizeMl: "asc" } } },
      take: 2,
    }),
  ]);

  const images = parseProductImages(product.images);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: images.map((i) => `${siteUrl}${i}`),
    description: product.description,
    sku: product.sku,
    brand: { "@type": "Brand", name: "Luxeauric Atelier" },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount || 1,
    },
    offers: {
      "@type": "Offer",
      url: `${siteUrl}/product/${product.slug}`,
      priceCurrency: "INR",
      price: product.salePrice,
      availability:
        product.stockQuantity > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Shop", item: `${siteUrl}/shop` },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${siteUrl}/product/${product.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ProductDetailClient
        product={JSON.parse(JSON.stringify(product))}
        relatedProducts={JSON.parse(JSON.stringify(related))}
        frequentlyBoughtTogether={JSON.parse(JSON.stringify(fbt))}
      />
    </>
  );
}
