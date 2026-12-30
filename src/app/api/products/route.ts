import { NextResponse } from "next/server";
import { getProducts, isPostgresConfigured } from "@/lib/db";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const products = await getProducts({
    q: searchParams.get("q") || undefined,
    category: searchParams.get("category") || undefined,
    installmentOnly: searchParams.get("installment") === "true",
    madeInMorocco: searchParams.get("madeInMorocco") === "true",
  });
  return NextResponse.json({
    source: isPostgresConfigured ? "postgres" : "seed",
    count: products.length,
    products,
  });
}
