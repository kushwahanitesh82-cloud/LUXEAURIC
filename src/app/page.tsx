import { prisma } from "@/lib/prisma";
import { HomeClient } from "@/components/home/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [
    categories,
    collections,
    bestSellers,
    newArrivals,
    allProductsForDiscovery,
    reviews,
    settings,
  ] = await Promise.all([
    prisma.category.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.collection.findMany({ where: { featured: true }, orderBy: { sortOrder: "asc" } }),
    prisma.product.findMany({
      where: { isActive: true, isBestSeller: true },
      include: { variants: { orderBy: { sizeMl: "asc" } } },
      orderBy: { reviewCount: "desc" },
      take: 8,
    }),
    prisma.product.findMany({
      where: { isActive: true, isNewArrival: true },
      include: { variants: { orderBy: { sizeMl: "asc" } } },
      orderBy: { createdAt: "desc" },
      take: 4,
    }),
    prisma.product.findMany({
      where: { isActive: true },
      include: { variants: { orderBy: { sizeMl: "asc" } } },
      orderBy: { rating: "desc" },
    }),
    prisma.review.findMany({
      where: { isApproved: true, isFeatured: true },
      include: { product: { select: { name: true, slug: true } } },
      orderBy: { createdAt: "desc" },
      take: 6,
    }),
    prisma.siteSetting.findMany(),
  ]);

  const settingsMap = Object.fromEntries(settings.map((s) => [s.key, s.value]));

  return (
    <HomeClient
      categories={categories}
      collections={collections}
      bestSellers={JSON.parse(JSON.stringify(bestSellers))}
      newArrivals={JSON.parse(JSON.stringify(newArrivals))}
      allProductsForDiscovery={JSON.parse(JSON.stringify(allProductsForDiscovery))}
      reviews={JSON.parse(JSON.stringify(reviews))}
      heroHeadline={settingsMap.heroHeadline || "YOUR SCENT. YOUR SIGNATURE."}
      heroSubheadline={
        settingsMap.heroSubheadline ||
        "Discover fragrances that define your personality and leave a lasting impression."
      }
      storyHeadline={
        settingsMap.storyHeadline || "MORE THAN A FRAGRANCE. AN IDENTITY."
      }
      storyBody={
        settingsMap.storyBody ||
        "Born between the historic ateliers of Grasse and the botanical heritage of India, Luxeauric Atelier crafts small-batch Extraits de Parfum that linger in memory long after you leave the room."
      }
    />
  );
}
