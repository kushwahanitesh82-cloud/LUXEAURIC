import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const [categories, collections] = await Promise.all([
    prisma.category.findMany({
      include: { _count: { select: { products: true } } },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.collection.findMany({
      include: { _count: { select: { products: true } } },
      orderBy: { sortOrder: "asc" },
    }),
  ]);
  return NextResponse.json({ categories, collections });
}

export async function POST(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const body = await req.json();
    const slug = String(body.name)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    if (body.type === "collection") {
      const collection = await prisma.collection.create({
        data: {
          name: body.name,
          slug,
          subtitle: body.subtitle || null,
          description: body.description || null,
          bannerImage: body.image || "/images/bottle-oud.jpg",
          featured: true,
        },
      });
      return NextResponse.json({ collection }, { status: 201 });
    }

    const category = await prisma.category.create({
      data: {
        name: body.name,
        slug,
        description: body.description || null,
        image: body.image || "/images/cat-unisex.jpg",
      },
    });
    return NextResponse.json({ category }, { status: 201 });
  } catch (err) {
    console.error("Category create error:", err);
    return NextResponse.json({ error: "Failed to create category or collection." }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  const type = searchParams.get("type");
  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

  if (type === "collection") {
    await prisma.collection.delete({ where: { id } });
  } else {
    await prisma.category.delete({ where: { id } });
  }
  return NextResponse.json({ success: true });
}
