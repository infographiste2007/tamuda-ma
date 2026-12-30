import { NextResponse } from "next/server";
import { z } from "zod";
import { SESSION_COOKIE_NAME, signSession } from "@/lib/auth";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(4),
  role: z.enum(["buyer", "seller", "admin"]).default("buyer"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid credentials payload" }, { status: 400 });
    }
    const { email, role } = parsed.data;
    const token = signSession({
      userId: `user-${role}-1`,
      role,
      email,
      fullName: role === "seller" ? "عبد الرحيم البقالي" : role === "admin" ? "إدارة تمودة" : "أمين التازي",
      sellerId: role === "seller" ? "seller-tetouan" : undefined,
    });
    const res = NextResponse.json({ ok: true, role, email });
    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Authentication failed" }, { status: 500 });
  }
}
