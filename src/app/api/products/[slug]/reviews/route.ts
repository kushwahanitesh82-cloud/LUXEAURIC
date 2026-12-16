import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const reviewSchema = z.object({
  customerName: z.string().trim().min(2).max(60).optional(),
  rating: z.number().int().min(1).max(5),
  title: z.string().trim().min(2).max(100),
  comment: z.string().trim().min(5).max(1000),
});

export async function POST(
  req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const user = await getCurrentUser();
    const product = await prisma.product.findFirst({
      where: { OR: [{ slug }, { id: slug }] },
    });
    if (!product) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    const body = await req.json();
    const parsed = reviewSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid review" },
        { status: 400 }
      );
    }

    const name = user?.name || parsed.data.customerName;
    if (!name) {
      return NextResponse.json({ error: "Please provide your name." }, { status: 400 });
    }

    const review = await prisma.review.create({
      data: {
        productId: product.id,
        userId: user?.id ?? null,
        customerName: name,
        rating: parsed.data.rating,
        title: parsed.data.title,
        comment: parsed.data.comment,
        verifiedPurchase: Boolean(user),
      },
    });

    const stats = await prisma.review.aggregate({
      where: { productId: product.id, isApproved: true },
      _avg: { rating: true },
      _count: true,
    });

    await prisma.product.update({
      where: { id: product.id },
      data: {
        rating: Number((stats._avg.rating || product.rating).toFixed(1)),
        reviewCount: stats._count,
      },
    });

    return NextResponse.json({ review }, { status: 201 });
  } catch (err) {
    console.error("Create review error:", err);
    return NextResponse.json({ error: "Failed to submit review." }, { status: 500 });
  }
}
