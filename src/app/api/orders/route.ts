import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, getGuestSessionId } from "@/lib/auth";
import {
  calculateShipping,
  calculateUpiDiscount,
  parseProductImages,
} from "@/lib/pricing";

const addressSchema = z.object({
  fullName: z.string().trim().min(2),
  phone: z.string().trim().min(8),
  line1: z.string().trim().min(4),
  line2: z.string().trim().optional(),
  city: z.string().trim().min(2),
  state: z.string().trim().min(2),
  postalCode: z.string().trim().min(4),
  country: z.string().trim().default("India"),
});

const createOrderSchema = z.object({
  customerName: z.string().trim().min(2),
  customerEmail: z.string().trim().email().toLowerCase(),
  customerPhone: z.string().trim().min(8),
  shippingAddress: addressSchema,
  billingAddress: addressSchema.optional(),
  paymentMethod: z.enum(["RAZORPAY_UPI", "RAZORPAY_CARD", "RAZORPAY_NETBANKING", "COD"]),
  couponCode: z.string().trim().optional(),
  notes: z.string().trim().optional(),
  items: z
    .array(
      z.object({
        productId: z.string(),
        sizeMl: z.number().int().positive(),
        quantity: z.number().int().positive(),
      })
    )
    .min(1),
});

export async function GET(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const scope = searchParams.get("scope");

  if (scope === "admin") {
    if (user.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    const orders = await prisma.order.findMany({
      include: { items: true },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ orders });
  }

  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ orders });
}

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    const guestSessionId = await getGuestSessionId();

    const body = await req.json();
    const parsed = createOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please complete all required checkout fields." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const resolvedItems: {
      productId: string;
      variantId?: string;
      productName: string;
      productSlug: string;
      productImage: string;
      sizeMl: number;
      sku: string;
      unitPrice: number;
      quantity: number;
      totalPrice: number;
    }[] = [];

    // Recompute all prices authoritatively from database
    for (const item of data.items) {
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
        include: { variants: true },
      });
      if (!product || !product.isActive) {
        return NextResponse.json({ error: "One of the fragrances is no longer available." }, { status: 400 });
      }
      const variant = product.variants.find((v) => v.sizeMl === item.sizeMl);
      const stock = variant?.stock ?? product.stockQuantity;
      if (stock < item.quantity) {
        return NextResponse.json(
          { error: `Insufficient stock for ${product.name} (${item.sizeMl}ml).` },
          { status: 400 }
        );
      }
      const unitPrice = variant?.salePrice ?? product.salePrice;
      const images = parseProductImages(product.images);
      resolvedItems.push({
        productId: product.id,
        variantId: variant?.id,
        productName: product.name,
        productSlug: product.slug,
        productImage: images[0],
        sizeMl: item.sizeMl,
        sku: variant?.sku ?? product.sku,
        unitPrice,
        quantity: item.quantity,
        totalPrice: unitPrice * item.quantity,
      });
    }

    const subtotal = resolvedItems.reduce((sum, i) => sum + i.totalPrice, 0);

    // Apply coupon if present
    let discountAmount = 0;
    let appliedCouponCode: string | null = null;
    if (data.couponCode) {
      const coupon = await prisma.coupon.findUnique({
        where: { code: data.couponCode.toUpperCase() },
      });
      if (
        coupon &&
        coupon.isActive &&
        (!coupon.expiresAt || coupon.expiresAt > new Date()) &&
        coupon.usedCount < coupon.usageLimit &&
        subtotal >= coupon.minOrderAmount
      ) {
        discountAmount =
          coupon.discountType === "PERCENT"
            ? Math.round((subtotal * coupon.discountValue) / 100)
            : coupon.discountValue;
        if (coupon.maxDiscount && discountAmount > coupon.maxDiscount) {
          discountAmount = coupon.maxDiscount;
        }
        appliedCouponCode = coupon.code;
      }
    }

    const afterCoupon = Math.max(0, subtotal - discountAmount);
    const upiDiscount = calculateUpiDiscount(afterCoupon, data.paymentMethod);
    const afterDiscounts = Math.max(0, afterCoupon - upiDiscount);
    const shippingAmount = calculateShipping(afterDiscounts);
    const totalAmount = afterDiscounts + shippingAmount;

    const orderNumber = `MA-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

    const order = await prisma.$transaction(async (tx) => {
      const created = await tx.order.create({
        data: {
          orderNumber,
          userId: user?.id ?? null,
          customerName: data.customerName,
          customerEmail: data.customerEmail,
          customerPhone: data.customerPhone,
          shippingAddress: JSON.stringify(data.shippingAddress),
          billingAddress: JSON.stringify(data.billingAddress || data.shippingAddress),
          subtotal,
          discountAmount,
          upiDiscount,
          shippingAmount,
          totalAmount,
          couponCode: appliedCouponCode,
          paymentMethod: data.paymentMethod,
          paymentStatus: "PENDING",
          orderStatus: data.paymentMethod === "COD" ? "CONFIRMED" : "PLACED",
          notes: data.notes || null,
          items: {
            create: resolvedItems.map((i) => ({
              productId: i.productId,
              productName: i.productName,
              productSlug: i.productSlug,
              productImage: i.productImage,
              sizeMl: i.sizeMl,
              sku: i.sku,
              unitPrice: i.unitPrice,
              quantity: i.quantity,
              totalPrice: i.totalPrice,
            })),
          },
        },
        include: { items: true },
      });

      // Decrement stock for COD orders immediately (for online orders, decremented on payment verification)
      if (data.paymentMethod === "COD") {
        for (const item of resolvedItems) {
          if (item.variantId) {
            await tx.productVariant.update({
              where: { id: item.variantId },
              data: { stock: { decrement: item.quantity } },
            });
          }
          await tx.product.update({
            where: { id: item.productId },
            data: { stockQuantity: { decrement: item.quantity } },
          });
        }
        if (appliedCouponCode) {
          await tx.coupon.update({
            where: { code: appliedCouponCode },
            data: { usedCount: { increment: 1 } },
          });
        }
        // Clear bag for COD order
        if (user) {
          await tx.cartItem.deleteMany({ where: { userId: user.id } });
        } else if (guestSessionId) {
          await tx.cartItem.deleteMany({ where: { sessionId: guestSessionId } });
        }
      }

      return created;
    });

    return NextResponse.json({ order }, { status: 201 });
  } catch (err) {
    console.error("Order create error:", err);
    return NextResponse.json({ error: "Failed to place order." }, { status: 500 });
  }
}
