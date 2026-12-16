import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyRazorpaySignature } from "@/lib/razorpay";
import { getCurrentUser, getGuestSessionId } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const {
      orderId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = await req.json();

    if (!orderId || !razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json({ error: "Missing payment verification fields." }, { status: 400 });
    }

    const isValid = verifyRazorpaySignature({
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      razorpaySignature: razorpay_signature,
    });

    if (!isValid) {
      await prisma.order.update({
        where: { id: orderId },
        data: { paymentStatus: "FAILED" },
      });
      return NextResponse.json({ error: "Invalid payment signature." }, { status: 400 });
    }

    const user = await getCurrentUser();
    const guestSessionId = await getGuestSessionId();

    const updatedOrder = await prisma.$transaction(async (tx) => {
      const order = await tx.order.findUnique({
        where: { id: orderId },
        include: { items: true },
      });
      if (!order) throw new Error("Order not found");

      if (order.paymentStatus !== "PAID") {
        for (const item of order.items) {
          await tx.product.update({
            where: { id: item.productId },
            data: { stockQuantity: { decrement: item.quantity } },
          });
          await tx.productVariant.updateMany({
            where: { productId: item.productId, sizeMl: item.sizeMl },
            data: { stock: { decrement: item.quantity } },
          });
        }
        if (order.couponCode) {
          await tx.coupon.update({
            where: { code: order.couponCode },
            data: { usedCount: { increment: 1 } },
          });
        }
      }

      if (user) {
        await tx.cartItem.deleteMany({ where: { userId: user.id } });
      } else if (guestSessionId) {
        await tx.cartItem.deleteMany({ where: { sessionId: guestSessionId } });
      }

      return tx.order.update({
        where: { id: orderId },
        data: {
          paymentStatus: "PAID",
          orderStatus: "CONFIRMED",
          razorpayOrderId: razorpay_order_id,
          razorpayPaymentId: razorpay_payment_id,
          razorpaySignature: razorpay_signature,
        },
        include: { items: true },
      });
    });

    return NextResponse.json({ verified: true, order: updatedOrder });
  } catch (err) {
    console.error("Razorpay verify error:", err);
    return NextResponse.json({ error: "Payment verification failed." }, { status: 500 });
  }
}
