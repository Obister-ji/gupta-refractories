import type { ProductBadge } from "@/data/products";

export interface GalleryShot {
  id?: string;
  src: string;
  alt: string;
}

export interface Partner {
  id?: string;
  name: string;
  logoUrl: string;
}

export interface DbCategory {
  slug: string;
  name: string;
  blurb?: string;
}

export interface CategoryWithProducts {
  slug: string;
  name: string;
  blurb: string;
  items: import("@/data/products").Product[];
}

export interface QuoteCartItem {
  product_slug: string;
  product_name: string;
  brand: string;
  quantity: number;
  price: number;
}

export interface QuoteRequestInput {
  name: string;
  phone: string;
  email: string;
  delivery_location: string;
  notes: string;
  cart_items: QuoteCartItem[];
}

export interface ProductSaveInput {
  name: string;
  slug: string;
  categorySlug: string;
  categoryName: string;
  brand: string;
  price?: number | null;
  unit?: string;
  badge?: ProductBadge | null;
  color?: string;
  size?: string | null;
  finish?: string;
  description?: string;
  image?: string;
  originalSlug?: string;
}

export interface AdminSessionStatus {
  authenticated: boolean;
  configured: boolean;
  username?: string;
}
