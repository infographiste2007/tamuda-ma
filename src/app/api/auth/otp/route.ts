import { NextResponse } from "next/server";
import { z } from "zod";
import { generateOtpCode } from "@/lib/auth";

const otpSchema = z.object({
  target: z.string().min(3),
  purpose: z.string().default("verify_account"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = otpSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid OTP target" }, { status: 400 });
    }
    const code = generateOtpCode();
    // In production, deliver via Moroccan SMS gateway / SMTP and store only hashed OTP in Postgres `otp_codes`
    return NextResponse.json({
      ok: true,
      target: parsed.data.target,
      expiresInSeconds: 300,
      demoOtp: code,
    });
  } catch {
    return NextResponse.json({ error: "OTP dispatch error" }, { status: 500 });
  }
}
