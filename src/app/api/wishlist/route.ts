import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, requireAuth } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ items: [], authenticated: false });
  }

  const items = await prisma.wishlistItem.findMany({
    where: { userId: user.id },
    include: {
      product: {
        include: { variants: { orderBy: { sizeMl: "asc" } } },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({
    authenticated: true,
    items: items.map((w) => w.product),
  });
}

export async function POST(req: Request) {
  const { user, error } = await requireAuth();
  if (error || !user) return error!;

  try {
    const { productId } = await req.json();
    if (!productId) {
      return NextResponse.json({ error: "Product ID required." }, { status: 400 });
    }

    const existing = await prisma.wishlistItem.findUnique({
      where: { userId_productId: { userId: user.id, productId } },
    });

    if (existing) {
      await prisma.wishlistItem.delete({ where: { id: existing.id } });
      return NextResponse.json({ wishlisted: false });
    }

    await prisma.wishlistItem.create({
      data: { userId: user.id, productId },
    });
    return NextResponse.json({ wishlisted: true }, { status: 201 });
  } catch (err) {
    console.error("Wishlist toggle error:", err);
    return NextResponse.json({ error: "Could not update wishlist." }, { status: 500 });
  }
}
