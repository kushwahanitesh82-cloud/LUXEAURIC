import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post) return { title: "Article Not Found" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post) notFound();

  return (
    <article className="bg-ivory py-16 lg:py-24">
      <div className="luxury-container max-w-3xl">
        <Link
          href="/blog"
          className="text-[11px] uppercase tracking-[0.2em] text-champagne hover:underline"
        >
          ← Back to Olfactory Journal
        </Link>
        <p className="mt-6 text-[11px] uppercase tracking-[0.22em] text-charcoal/60">
          {post.category} · {post.readTime} · By {post.author}
        </p>
        <h1 className="mt-3 font-serif-display text-3xl leading-tight sm:text-5xl">
          {post.title}
        </h1>

        <div className="relative mt-8 aspect-[16/9] overflow-hidden bg-beige">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 800px"
            className="object-cover"
          />
        </div>

        <div className="mt-10 space-y-5 bg-white p-8 sm:p-12 border border-charcoal/10 text-base leading-relaxed text-charcoal/85">
          {post.content.split("\n\n").map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
