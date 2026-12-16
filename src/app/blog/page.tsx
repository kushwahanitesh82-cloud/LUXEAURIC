import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Olfactory Journal & Editorial Stories",
  description:
    "Read Luxeauric Atelier's essays on 90-day slow maceration, fragrance layering, and sourcing noble botanicals.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="bg-ivory py-16 lg:py-24">
      <div className="luxury-container">
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.26em] text-champagne">
            The Luxeauric Atelier Journal
          </p>
          <h1 className="mt-2 font-serif-display text-4xl sm:text-5xl">
            Notes &amp; Craftsmanship
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-charcoal/70">
            Stories from our Grasse and Mumbai ateliers on scent architecture, raw absolutes, and personal rituals.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group overflow-hidden border border-charcoal/10 bg-white"
            >
              <div className="relative aspect-[16/10] bg-beige">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-7">
                <p className="text-[10px] uppercase tracking-[0.2em] text-champagne">
                  {post.category} · {post.readTime}
                </p>
                <h2 className="mt-2 font-serif-display text-2xl text-charcoal group-hover:text-champagne">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                  {post.excerpt}
                </p>
                <p className="mt-5 text-[11px] uppercase tracking-[0.18em] text-charcoal underline underline-offset-4">
                  Read Essay →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
