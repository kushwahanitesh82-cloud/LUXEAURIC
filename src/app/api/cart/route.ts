import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { prisma } from "@/lib/prisma";
import {
  getCurrentUser,
  getGuestSessionId,
  setGuestSessionCookie,
} from "@/lib/auth";
import { calculateShipping } from "@/lib/pricing";

async function loadCartItems(userId: string | null, sessionId: string | null) {
  if (!userId && !sessionId) return [];
  const items = await prisma.cartItem.findMany({
    where: userId ? { userId } : { sessionId: sessionId!, userId: null },
    include: {
      product: {
        include: { variants: { orderBy: { sizeMl: "asc" } } },
      },
      variant: true,
    },
    orderBy: { createdAt: "asc" },
  });

  return items.map((item) => {
    const unitPrice = item.variant?.salePrice ?? item.product.salePrice;
    const originalPrice = item.variant?.price ?? item.product.price;
    const stock = item.variant?.stock ?? item.product.stockQuantity;
    return {
      id: item.id,
      productId: item.productId,
      variantId: item.variantId,
      sizeMl: item.sizeMl,
      quantity: item.quantity,
      unitPrice,
      originalPrice,
      lineTotal: unitPrice * item.quantity,
      stock,
      product: {
        id: item.product.id,
        name: item.product.name,
        slug: item.product.slug,
        subtitle: item.product.subtitle,
        images: item.product.images,
        fragranceFamily: item.product.fragranceFamily,
        gender: item.product.gender,
        sku: item.variant?.sku ?? item.product.sku,
      },
    };
  });
}

export async function GET() {
  try {
    const user = await getCurrentUser();
    const sessionId = await getGuestSessionId();
    const items = await loadCartItems(user?.id ?? null, sessionId);
    const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);
    const shipping = calculateShipping(subtotal);
    return NextResponse.json({
      items,
      subtotal,
      shipping,
      total: subtotal + shipping,
      itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
    });
  } catch (err) {
    console.error("Cart GET error:", err);
    return NextResponse.json({ error: "Failed to load bag." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { productId, variantId, sizeMl = 50, quantity = 1 } = body;

    if (!productId || quantity < 1) {
      return NextResponse.json({ error: "Invalid product or quantity." }, { status: 400 });
    }

    const product = await prisma.product.findUnique({
      where: { id: productId },
      include: { variants: true },
    });
    if (!product || !product.isActive) {
      return NextResponse.json({ error: "Product unavailable." }, { status: 404 });
    }

    const matchedVariant =
      (variantId ? product.variants.find((v) => v.id === variantId) : null) ||
      product.variants.find((v) => v.sizeMl === Number(sizeMl)) ||
      product.variants[0] ||
      null;

    const resolvedSize = matchedVariant?.sizeMl ?? Number(sizeMl);
    const availableStock = matchedVariant?.stock ?? product.stockQuantity;

    if (availableStock <= 0) {
      return NextResponse.json({ error: "Selected size is currently out of stock." }, { status: 400 });
    }

    const user = await getCurrentUser();
    let sessionId = await getGuestSessionId();
    let needsCookie = false;

    if (!user && !sessionId) {
      sessionId = randomUUID();
      needsCookie = true;
    }

    const existing = await prisma.cartItem.findFirst({
      where: user
        ? { userId: user.id, productId, sizeMl: resolvedSize }
        : { sessionId: sessionId!, userId: null, productId, sizeMl: resolvedSize },
    });

    const nextQty = Math.min(availableStock, (existing?.quantity ?? 0) + Number(quantity));

    if (existing) {
      await prisma.cartItem.update({
        where: { id: existing.id },
        data: { quantity: nextQty, variantId: matchedVariant?.id ?? existing.variantId },
      });
    } else {
      await prisma.cartItem.create({
        data: {
          userId: user?.id ?? null,
          sessionId: user ? null : sessionId,
          productId,
          variantId: matchedVariant?.id ?? null,
          sizeMl: resolvedSize,
          quantity: Math.min(availableStock, Number(quantity)),
        },
      });
    }

    const items = await loadCartItems(user?.id ?? null, sessionId);
    const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);
    const shipping = calculateShipping(subtotal);

    const response = NextResponse.json({
      items,
      subtotal,
      shipping,
      total: subtotal + shipping,
      itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
    });

    if (needsCookie && sessionId) {
      setGuestSessionCookie(response, sessionId);
    }
    return response;
  } catch (err) {
    console.error("Cart POST error:", err);
    return NextResponse.json({ error: "Failed to add to bag." }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { itemId, quantity } = body;
    if (!itemId) {
      return NextResponse.json({ error: "Cart item ID required." }, { status: 400 });
    }

    const user = await getCurrentUser();
    const sessionId = await getGuestSessionId();
    if (!user && !sessionId) {
      return NextResponse.json({ error: "Cart session not found." }, { status: 404 });
    }

    const existing = await prisma.cartItem.findFirst({
      where: {
        id: itemId,
        ...(user ? { userId: user.id } : { sessionId: sessionId!, userId: null }),
      },
      include: { product: true, variant: true },
    });

    if (!existing) {
      return NextResponse.json({ error: "Item not found in bag." }, { status: 404 });
    }

    const maxStock = existing.variant?.stock ?? existing.product.stockQuantity;
    if (Number(quantity) <= 0) {
      await prisma.cartItem.delete({ where: { id: itemId } });
    } else {
      await prisma.cartItem.update({
        where: { id: itemId },
        data: { quantity: Math.min(maxStock, Number(quantity)) },
      });
    }

    const items = await loadCartItems(user?.id ?? null, sessionId);
    const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);
    const shipping = calculateShipping(subtotal);

    return NextResponse.json({
      items,
      subtotal,
      shipping,
      total: subtotal + shipping,
      itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
    });
  } catch (err) {
    console.error("Cart PATCH error:", err);
    return NextResponse.json({ error: "Failed to update bag." }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const itemId = searchParams.get("itemId");

    const user = await getCurrentUser();
    const sessionId = await getGuestSessionId();
    if (!user && !sessionId) {
      return NextResponse.json({ items: [], subtotal: 0, shipping: 0, total: 0, itemCount: 0 });
    }

    if (itemId) {
      await prisma.cartItem.deleteMany({
        where: {
          id: itemId,
          ...(user ? { userId: user.id } : { sessionId: sessionId!, userId: null }),
        },
      });
    } else {
      await prisma.cartItem.deleteMany({
        where: user ? { userId: user.id } : { sessionId: sessionId!, userId: null },
      });
    }

    const items = await loadCartItems(user?.id ?? null, sessionId);
    const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);
    const shipping = calculateShipping(subtotal);

    return NextResponse.json({
      items,
      subtotal,
      shipping,
      total: subtotal + shipping,
      itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
    });
  } catch (err) {
    console.error("Cart DELETE error:", err);
    return NextResponse.json({ error: "Failed to remove item." }, { status: 500 });
  }
}
