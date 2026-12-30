import { NextResponse } from "next/server";
import { getSellers } from "@/lib/db";

export async function GET() {
  const sellers = await getSellers();
  return NextResponse.json({ count: sellers.length, sellers });
}
