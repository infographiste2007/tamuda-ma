import { NextResponse } from "next/server";
import { getRfqs } from "@/lib/db";

export async function GET() {
  const rfqs = await getRfqs();
  return NextResponse.json({ count: rfqs.length, rfqs });
}
