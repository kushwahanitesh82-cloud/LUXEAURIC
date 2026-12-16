import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const product = await prisma.product.findFirst({
      where: { OR: [{ slug }, { id: slug }] },
      include: {
        variants: { orderBy: { sizeMl: "asc" } },
        category: true,
        collection: true,
        reviews: {
          where: { isApproved: true },
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!product) {
      return NextResponse.json({ error: "Fragrance not found." }, { status: 404 });
    }

    const related = await prisma.product.findMany({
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
    });

    return NextResponse.json({ product, related });
  } catch (err) {
    console.error("Product detail error:", err);
    return NextResponse.json({ error: "Failed to load fragrance." }, { status: 500 });
  }
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const { slug } = await context.params;
    const existing = await prisma.product.findFirst({
      where: { OR: [{ slug }, { id: slug }] },
    });
    if (!existing) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    const body = await req.json();
    const {
      name,
      subtitle,
      description,
      price,
      salePrice,
      stockQuantity,
      isFeatured,
      isBestSeller,
      isNewArrival,
      isActive,
      gender,
      fragranceFamily,
      topNotes,
      heartNotes,
      baseNotes,
      images,
      variants,
    } = body;

    const updated = await prisma.product.update({
      where: { id: existing.id },
      data: {
        ...(name !== undefined ? { name } : {}),
        ...(subtitle !== undefined ? { subtitle } : {}),
        ...(description !== undefined ? { description } : {}),
        ...(price !== undefined ? { price: Number(price) } : {}),
        ...(salePrice !== undefined ? { salePrice: Number(salePrice) } : {}),
        ...(stockQuantity !== undefined ? { stockQuantity: Number(stockQuantity) } : {}),
        ...(isFeatured !== undefined ? { isFeatured: Boolean(isFeatured) } : {}),
        ...(isBestSeller !== undefined ? { isBestSeller: Boolean(isBestSeller) } : {}),
        ...(isNewArrival !== undefined ? { isNewArrival: Boolean(isNewArrival) } : {}),
        ...(isActive !== undefined ? { isActive: Boolean(isActive) } : {}),
        ...(gender !== undefined ? { gender } : {}),
        ...(fragranceFamily !== undefined ? { fragranceFamily } : {}),
        ...(topNotes !== undefined ? { topNotes } : {}),
        ...(heartNotes !== undefined ? { heartNotes } : {}),
        ...(baseNotes !== undefined ? { baseNotes } : {}),
        ...(Array.isArray(images) ? { images: JSON.stringify(images) } : {}),
      },
      include: { variants: true },
    });

    if (Array.isArray(variants)) {
      for (const v of variants) {
        if (v.id) {
          await prisma.productVariant.update({
            where: { id: v.id },
            data: {
              price: Number(v.price),
              salePrice: Number(v.salePrice),
              stock: Number(v.stock),
            },
          });
        }
      }
    }

    return NextResponse.json({ product: updated });
  } catch (err) {
    console.error("Update product error:", err);
    return NextResponse.json({ error: "Failed to update product." }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const { slug } = await context.params;
    const existing = await prisma.product.findFirst({
      where: { OR: [{ slug }, { id: slug }] },
    });
    if (!existing) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    await prisma.product.delete({ where: { id: existing.id } });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Delete product error:", err);
    return NextResponse.json(
      { error: "Cannot delete product with existing order history; deactivate it instead." },
      { status: 409 }
    );
  }
}
