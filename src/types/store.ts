export interface ProductVariantDTO {
  id: string;
  productId: string;
  sizeMl: number;
  price: number;
  salePrice: number;
  sku: string;
  stock: number;
}

export interface ReviewDTO {
  id: string;
  productId: string;
  customerName: string;
  customerAvatar?: string | null;
  rating: number;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  isFeatured: boolean;
  createdAt: string;
}

export interface ProductDTO {
  id: string;
  name: string;
  slug: string;
  subtitle?: string | null;
  description: string;
  ingredients: string;
  price: number;
  salePrice: number;
  images: string;
  gender: string;
  fragranceFamily: string;
  topNotes: string;
  heartNotes: string;
  baseNotes: string;
  longevity: string;
  sillage: string;
  occasion: string;
  concentration: string;
  sku: string;
  stockQuantity: number;
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  isBestSeller: boolean;
  isNewArrival: boolean;
  isActive: boolean;
  seoTitle?: string | null;
  seoDescription?: string | null;
  category?: { name: string; slug: string } | null;
  collection?: { name: string; slug: string } | null;
  variants: ProductVariantDTO[];
  reviews?: ReviewDTO[];
}

export interface CartItemDTO {
  id: string;
  productId: string;
  variantId?: string | null;
  sizeMl: number;
  quantity: number;
  unitPrice: number;
  originalPrice: number;
  lineTotal: number;
  stock: number;
  product: {
    id: string;
    name: string;
    slug: string;
    subtitle?: string | null;
    images: string;
    fragranceFamily: string;
    gender: string;
    sku: string;
  };
}

export interface UserDTO {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  role: string;
}
