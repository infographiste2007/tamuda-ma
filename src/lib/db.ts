import { SEED_CATEGORIES, SEED_ORDERS, SEED_PRODUCTS, SEED_RFQS, SEED_SELLERS } from "./seed-data";
import type { Category, Order, Product, RFQRequest, SellerProfile } from "./types";

/**
 * Scalable Data Access Layer for Tamuda.ma
 * --------------------------------------------------------------------------
 * When DATABASE_URL (PostgreSQL / Neon / Supabase) is provisioned in Vercel,
 * wire the Prisma/pg client inside these functions. Until then, the platform
 * uses structured seed datasets so all routes & portals work seamlessly.
 */

export const isPostgresConfigured = Boolean(process.env.DATABASE_URL);

export async function getCategories(): Promise<Category[]> {
  return SEED_CATEGORIES;
}

export async function getProducts(filters?: {
  q?: string;
  category?: string;
  installmentOnly?: boolean;
  madeInMorocco?: boolean;
}): Promise<Product[]> {
  let list = [...SEED_PRODUCTS];
  if (filters?.category && filters.category !== "all") {
    list = list.filter((p) => p.categorySlug === filters.category);
  }
  if (filters?.installmentOnly) {
    list = list.filter((p) => p.installment.enabled);
  }
  if (filters?.madeInMorocco) {
    list = list.filter((p) => p.madeInMorocco);
  }
  if (filters?.q) {
    const query = filters.q.toLowerCase().trim();
    list = list.filter((p) =>
      [p.name.ar, p.name.fr, p.name.en, p.name.es, p.name.tzm, p.sku, p.originCity, p.categorySlug]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }
  return list;
}

export async function getSellers(): Promise<SellerProfile[]> {
  return SEED_SELLERS;
}

export async function getRfqs(): Promise<RFQRequest[]> {
  return SEED_RFQS;
}

export async function getOrders(): Promise<Order[]> {
  return SEED_ORDERS;
}
