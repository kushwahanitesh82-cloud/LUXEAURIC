import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { z } from "zod";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const gender = searchParams.get("gender");
    const family = searchParams.get("family");
    const collection = searchParams.get("collection");
    const category = searchParams.get("category");
    const occasion = searchParams.get("occasion");
    const size = searchParams.get("size");
    const q = searchParams.get("q")?.trim();
    const minPrice = Number(searchParams.get("minPrice") || 0);
    const maxPrice = Number(searchParams.get("maxPrice") || 0);
    const bestSeller = searchParams.get("bestSeller");
    const newArrival = searchParams.get("newArrival");
    const featured = searchParams.get("featured");
    const includeInactive = searchParams.get("includeInactive") === "true";
    const sort = searchParams.get("sort") || "popular";
    const page = Math.max(1, Number(searchParams.get("page") || 1));
    const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit") || 12)));

    const where: Prisma.ProductWhereInput = {};
    if (!includeInactive) {
      where.isActive = true;
    }

    if (gender && gender !== "ALL") {
      where.gender = gender.toUpperCase();
    }
    if (family && family !== "ALL") {
      where.fragranceFamily = family.toUpperCase();
    }
    if (collection) {
      where.collection = { slug: collection };
    }
    if (category) {
      where.category = { slug: category };
    }
    if (occasion && occasion !== "ALL") {
      where.occasion = { contains: occasion };
    }
    if (bestSeller === "true") where.isBestSeller = true;
    if (newArrival === "true") where.isNewArrival = true;
    if (featured === "true") where.isFeatured = true;

    if (minPrice > 0 || maxPrice > 0) {
      where.salePrice = {
        ...(minPrice > 0 ? { gte: minPrice } : {}),
        ...(maxPrice > 0 ? { lte: maxPrice } : {}),
      };
    }

    if (size) {
      const sizeNum = Number(size);
      if (!Number.isNaN(sizeNum)) {
        where.variants = { some: { sizeMl: sizeNum, stock: { gt: 0 } } };
      }
    }

    if (q) {
      where.OR = [
        { name: { contains: q } },
        { subtitle: { contains: q } },
        { description: { contains: q } },
        { topNotes: { contains: q } },
        { heartNotes: { contains: q } },
        { baseNotes: { contains: q } },
        { fragranceFamily: { contains: q.toUpperCase() } },
      ];
    }

    let orderBy: Prisma.ProductOrderByWithRelationInput[] = [
      { isBestSeller: "desc" },
      { reviewCount: "desc" },
    ];
    if (sort === "price-asc") orderBy = [{ salePrice: "asc" }];
    else if (sort === "price-desc") orderBy = [{ salePrice: "desc" }];
    else if (sort === "newest") orderBy = [{ isNewArrival: "desc" }, { createdAt: "desc" }];
    else if (sort === "rating") orderBy = [{ rating: "desc" }, { reviewCount: "desc" }];

    const [total, products] = await Promise.all([
      prisma.product.count({ where }),
      prisma.product.findMany({
        where,
        include: {
          variants: { orderBy: { sizeMl: "asc" } },
          category: { select: { name: true, slug: true } },
          collection: { select: { name: true, slug: true } },
        },
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
      }),
    ]);

    return NextResponse.json({
      products,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    console.error("Products GET error:", err);
    return NextResponse.json({ error: "Failed to fetch fragrances." }, { status: 500 });
  }
}

const createProductSchema = z.object({
  name: z.string().min(2),
  subtitle: z.string().optional(),
  description: z.string().min(10),
  ingredients: z.string().optional(),
  price: z.number().int().positive(),
  salePrice: z.number().int().positive(),
  images: z.array(z.string()).min(1),
  gender: z.enum(["MEN", "WOMEN", "UNISEX", "GIFT_SET"]),
  fragranceFamily: z.enum(["WOODY", "FLORAL", "CITRUS", "FRESH", "OUD", "ORIENTAL", "GOURMAND"]),
  topNotes: z.string().min(2),
  heartNotes: z.string().min(2),
  baseNotes: z.string().min(2),
  longevity: z.string().optional(),
  sillage: z.string().optional(),
  occasion: z.string().optional(),
  concentration: z.string().optional(),
  sku: z.string().min(2),
  stockQuantity: z.number().int().nonnegative().default(50),
  isFeatured: z.boolean().optional(),
  isBestSeller: z.boolean().optional(),
  isNewArrival: z.boolean().optional(),
  categoryId: z.string().optional(),
  collectionId: z.string().optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  variants: z
    .array(
      z.object({
        sizeMl: z.number().int().positive(),
        price: z.number().int().positive(),
        salePrice: z.number().int().positive(),
        sku: z.string(),
        stock: z.number().int().nonnegative(),
      })
    )
    .optional(),
});

export async function POST(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;

  try {
    const body = await req.json();
    const parsed = createProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid product payload" },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const baseSlug = d.name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const existingSlug = await prisma.product.findUnique({ where: { slug: baseSlug } });
    const slug = existingSlug ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const defaultVariants = d.variants?.length
      ? d.variants
      : [
          { sizeMl: 30, price: Math.round(d.price * 0.72), salePrice: Math.round(d.salePrice * 0.72), sku: `${d.sku}-30`, stock: 25 },
          { sizeMl: 50, price: d.price, salePrice: d.salePrice, sku: `${d.sku}-50`, stock: d.stockQuantity },
          { sizeMl: 75, price: Math.round(d.price * 1.32), salePrice: Math.round(d.salePrice * 1.32), sku: `${d.sku}-75`, stock: 20 },
          { sizeMl: 100, price: Math.round(d.price * 1.62), salePrice: Math.round(d.salePrice * 1.62), sku: `${d.sku}-100`, stock: 15 },
        ];

    const product = await prisma.product.create({
      data: {
        name: d.name,
        slug,
        subtitle: d.subtitle || null,
        description: d.description,
        ingredients: d.ingredients || undefined,
        price: d.price,
        salePrice: d.salePrice,
        images: JSON.stringify(d.images),
        gender: d.gender,
        fragranceFamily: d.fragranceFamily,
        topNotes: d.topNotes,
        heartNotes: d.heartNotes,
        baseNotes: d.baseNotes,
        longevity: d.longevity || "10–12 Hours",
        sillage: d.sillage || "Strong & Enveloping",
        occasion: d.occasion || "Evening & Signature",
        concentration: d.concentration || "Extrait de Parfum (25%)",
        sku: d.sku,
        stockQuantity: d.stockQuantity,
        isFeatured: Boolean(d.isFeatured),
        isBestSeller: Boolean(d.isBestSeller),
        isNewArrival: Boolean(d.isNewArrival),
        categoryId: d.categoryId || null,
        collectionId: d.collectionId || null,
        seoTitle: d.seoTitle || `${d.name} | Luxeauric Atelier`,
        seoDescription: d.seoDescription || d.description,
        variants: {
          create: defaultVariants,
        },
      },
      include: { variants: true },
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (err) {
    console.error("Create product error:", err);
    return NextResponse.json({ error: "Failed to create product." }, { status: 500 });
  }
}
