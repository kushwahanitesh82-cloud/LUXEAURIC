import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { code, subtotal } = await req.json();
    if (!code || typeof code !== "string") {
      return NextResponse.json({ error: "Please enter a privilege code." }, { status: 400 });
    }

    const coupon = await prisma.coupon.findUnique({
      where: { code: code.trim().toUpperCase() },
    });

    if (!coupon || !coupon.isActive) {
      return NextResponse.json({ error: "Invalid or expired privilege code." }, { status: 404 });
    }
    if (coupon.expiresAt && coupon.expiresAt < new Date()) {
      return NextResponse.json({ error: "This privilege code has expired." }, { status: 400 });
    }
    if (coupon.usedCount >= coupon.usageLimit) {
      return NextResponse.json({ error: "This privilege code has reached its limit." }, { status: 400 });
    }
    if (Number(subtotal) < coupon.minOrderAmount) {
      return NextResponse.json(
        { error: `Minimum order of ₹${coupon.minOrderAmount.toLocaleString("en-IN")} required for ${coupon.code}.` },
        { status: 400 }
      );
    }

    let discountAmount =
      coupon.discountType === "PERCENT"
        ? Math.round((Number(subtotal) * coupon.discountValue) / 100)
        : coupon.discountValue;

    if (coupon.maxDiscount && discountAmount > coupon.maxDiscount) {
      discountAmount = coupon.maxDiscount;
    }

    return NextResponse.json({
      code: coupon.code,
      description: coupon.description,
      discountAmount,
    });
  } catch (err) {
    console.error("Coupon validate error:", err);
    return NextResponse.json({ error: "Could not verify coupon." }, { status: 500 });
  }
}
