import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const [
      totalOrders,
      totalCustomers,
      totalProducts,
      orders,
      recentOrders,
      lowStockProducts,
    ] = await Promise.all([
      prisma.order.count(),
      prisma.user.count({ where: { role: "CUSTOMER" } }),
      prisma.product.count(),
      prisma.order.findMany({
        where: { orderStatus: { not: "CANCELLED" } },
        select: { totalAmount: true, createdAt: true, paymentStatus: true },
      }),
      prisma.order.findMany({
        include: { items: true },
        orderBy: { createdAt: "desc" },
        take: 8,
      }),
      prisma.product.findMany({
        where: { stockQuantity: { lte: 15 } },
        select: { id: true, name: true, sku: true, stockQuantity: true },
        take: 6,
      }),
    ]);

    const totalSales = orders.reduce((sum, o) => sum + o.totalAmount, 0);

    // Group revenue by month (last 6 months)
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthlyMap = new Map<string, number>();
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      monthlyMap.set(`${monthNames[d.getMonth()]} ${d.getFullYear().toString().slice(-2)}`, 0);
    }
    for (const o of orders) {
      const d = new Date(o.createdAt);
      const label = `${monthNames[d.getMonth()]} ${d.getFullYear().toString().slice(-2)}`;
      if (monthlyMap.has(label)) {
        monthlyMap.set(label, (monthlyMap.get(label) || 0) + o.totalAmount);
      }
    }

    const revenueSeries = Array.from(monthlyMap.entries()).map(([month, revenue]) => ({
      month,
      revenue,
    }));

    return NextResponse.json({
      metrics: {
        totalSales,
        totalOrders,
        totalCustomers,
        totalProducts,
      },
      revenueSeries,
      recentOrders,
      lowStockProducts,
    });
  } catch (err) {
    console.error("Admin overview error:", err);
    return NextResponse.json({ error: "Failed to load admin overview." }, { status: 500 });
  }
}
