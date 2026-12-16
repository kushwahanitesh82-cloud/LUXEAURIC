import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const orderNumber = searchParams.get("orderNumber")?.trim().toUpperCase();
    const email = searchParams.get("email")?.trim().toLowerCase();

    if (!orderNumber) {
      return NextResponse.json({ error: "Order number is required." }, { status: 400 });
    }

    const order = await prisma.order.findUnique({
      where: { orderNumber },
      include: { items: true },
    });

    if (!order) {
      return NextResponse.json({ error: "No order found with that order number." }, { status: 404 });
    }

    if (email && order.customerEmail.toLowerCase() !== email) {
      return NextResponse.json(
        { error: "Email address does not match this order." },
        { status: 403 }
      );
    }

    return NextResponse.json({
      order: {
        orderNumber: order.orderNumber,
        orderStatus: order.orderStatus,
        paymentMethod: order.paymentMethod,
        paymentStatus: order.paymentStatus,
        totalAmount: order.totalAmount,
        trackingNumber: order.trackingNumber,
        courierName: order.courierName,
        createdAt: order.createdAt,
        updatedAt: order.updatedAt,
        items: order.items,
      },
    });
  } catch (err) {
    console.error("Track order error:", err);
    return NextResponse.json({ error: "Failed to track order." }, { status: 500 });
  }
}
