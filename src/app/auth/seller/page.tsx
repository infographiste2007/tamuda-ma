"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, FileBadge2, KeyRound, Mail, ShieldCheck, Store, Upload } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { BrandLogo } from "@/components/BrandLogo";
import { ZelligeBorder } from "@/components/Patterns";

export default function SellerAuthPage() {
  const { locale, loginUser, registerSellerProfile, showToast } = useApp();
  const router = useRouter();

  const [mode, setMode] = useState<"login" | "register" | "otp">("login");
  const [email, setEmail] = useState("seller@tamuda.ma");
  const [password, setPassword] = useState("Seller2026!");
  const [companyAr, setCompanyAr] = useState("");
  const [companyFr, setCompanyFr] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [phone, setPhone] = useState("+212 661 24 89 10");
  const [city, setCity] = useState("تطوان");
  const [rcNumber, setRcNumber] = useState("");
  const [iceNumber, setIceNumber] = useState("");
  const [cinNumber, setCinNumber] = useState("");
  const [rcDocName, setRcDocName] = useState("");
  const [cinDocName, setCinDocName] = useState("");
  const [otpInput, setOtpInput] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("739204");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role: "seller" }),
      });
    } catch {}
    loginUser({
      id: "user-seller-1",
      role: "seller",
      fullName: "عبد الرحيم البقالي",
      email,
      phone,
      companyName: "دار تمودة للزليج ومواد البناء",
      city: "تطوان",
      verified: true,
      sellerId: "seller-tetouan",
      createdAt: new Date().toISOString(),
    });
    showToast(locale === "ar" ? "تم الدخول إلى لوحة البائع" : "Connecté à l'Espace Vendeur");
    router.push("/seller");
  };

  const handleRegisterStart = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rcNumber.trim() || !cinNumber.trim()) {
      showToast(locale === "ar" ? "المرجو إدخال رقم السجل التجاري RC والبطاقة الوطنية CIN" : "RC et CIN obligatoires");
      return;
    }
    try {
      const res = await fetch("/api/auth/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target: phone, purpose: "verify_seller_kyc" }),
      });
      const data = await res.json();
      if (data.demoOtp) setGeneratedOtp(data.demoOtp);
    } catch {}
    setMode("otp");
  };

  const handleOtpComplete = (e: React.FormEvent) => {
    e.preventDefault();
    const newSellerId = `seller-${Date.now()}`;
    registerSellerProfile({
      id: newSellerId,
      userId: `user-${Date.now()}`,
      companyName: {
        ar: companyAr || "مؤسسة مورد مغربي",
        fr: companyFr || companyAr || "Fournisseur Marocain",
        tzm: companyAr || "ⵜⴰⵎⵙⵙⵓⵔⵜ",
        en: companyFr || companyAr || "Moroccan Supplier",
        es: companyFr || companyAr || "Proveedor Marroquí",
      },
      ownerName: ownerName || "مالك الشركة",
      email,
      phone,
      city,
      region: "Tanger-Tétouan-Al Hoceïma",
      rcNumber,
      iceNumber: iceNumber || "003999111000055",
      cinNumber,
      rcDocName: rcDocName || "rc_uploaded.pdf",
      cinDocName: cinDocName || "cin_uploaded.pdf",
      verified: false,
      verificationStatus: "pending",
      madeInMoroccoBadge: true,
      exportReady: true,
      rating: 0,
      reviewCount: 0,
      responseRate: 100,
      yearsActive: 1,
      walletBalanceMad: 0,
      pendingPayoutMad: 0,
      avatarColor: "#0E4D3B",
      categories: ["construction"],
      joinedAt: new Date().toISOString().slice(0, 10),
    });
    loginUser({
      id: `user-${Date.now()}`,
      role: "seller",
      fullName: ownerName || "مالك الشركة",
      email,
      phone,
      companyName: companyAr || companyFr,
      city,
      verified: false,
      sellerId: newSellerId,
      createdAt: new Date().toISOString(),
    });
    showToast(locale === "ar" ? "تم إرسال ملف الاعتماد (RC/CIN) للمراجعة الإدارية" : "Dossier KYC envoyé à l'admin");
    router.push("/seller");
  };

  return (
    <div className="min-h-screen bg-emerald-deep flex flex-col">
      <ZelligeBorder />
      <div className="mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-4 py-10">
        <div className="grid w-full grid-cols-1 overflow-hidden rounded-3xl border border-brass/50 bg-ivory-surface shadow-morocco-lg md:grid-cols-12">
          {/* Dark Emerald Seller Cockpit Panel */}
          <div className="flex flex-col justify-between bg-zellige-subtle p-8 text-ivory md:col-span-5">
            <div>
              <Link href="/" className="inline-flex items-center gap-2 text-xs font-bold text-brass-light hover:underline">
                <ArrowLeft className="h-3.5 w-3.5" /> Tamuda.ma
              </Link>
              <div className="mt-6">
                <BrandLogo locale={locale} inverted />
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-brass px-3 py-1 text-xs font-extrabold text-emerald-deep">
                <Store className="h-3.5 w-3.5" />
                {locale === "ar" ? "تسجيل الموردين والمصانع" : "Onboarding Vendeurs B2B"}
              </span>
              <h1 className="font-display mt-3 text-2xl font-bold leading-snug">
                {locale === "ar" ? "بع بالجملة والتقسيط بوثائق معتمدة" : "Vendez en gros avec certification officielle"}
              </h1>
              <ul className="mt-5 space-y-2.5 text-xs text-ivory/85">
                <li className="flex items-center gap-2"><FileBadge2 className="h-4 w-4 text-brass-light" /> {locale === "ar" ? "السجل التجاري (RC) و ICE" : "Registre de Commerce & ICE"}</li>
                <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brass-light" /> {locale === "ar" ? "البطاقة الوطنية للمسير (CIN)" : "Carte d'Identité Nationale (CIN)"}</li>
                <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brass-light" /> {locale === "ar" ? "محفظة مالية لضمان الأقساط والتحويلات" : "Portefeuille sécurisé & virements"}</li>
              </ul>
            </div>
            <div className="mt-8 rounded-2xl border border-brass/30 bg-emerald-deep/70 p-3 text-[11px] text-ivory/80">
              {locale === "ar" ? "هل أنت مشترٍ أو تاجر تجزئة؟" : "Vous êtes acheteur ?"}{" "}
              <Link href="/auth/buyer" className="font-bold text-brass-light underline">
                {locale === "ar" ? "انتقل لفضاء الزبون" : "Espace Acheteur"}
              </Link>
            </div>
          </div>

          <div className="p-8 md:col-span-7">
            <div className="mb-6 flex gap-2">
              <button type="button" onClick={() => setMode("login")} className={`rounded-full px-4 py-1.5 text-xs font-bold ${mode === "login" ? "bg-emerald-morocco text-ivory" : "bg-ivory-sand text-cedar-muted"}`}>
                {locale === "ar" ? "دخول البائع" : "Connexion Vendeur"}
              </button>
              <button type="button" onClick={() => setMode("register")} className={`rounded-full px-4 py-1.5 text-xs font-bold ${mode === "register" ? "bg-emerald-morocco text-ivory" : "bg-ivory-sand text-cedar-muted"}`}>
                {locale === "ar" ? "فتح متجر جملة (RC/CIN)" : "Ouvrir un compte pro"}
              </button>
            </div>

            {mode === "login" && (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-bold text-cedar-muted">Email Pro</label>
                  <div className="flex items-center gap-2 rounded-xl border border-ivory-border bg-ivory px-3 py-2.5">
                    <Mail className="h-4 w-4 text-emerald-morocco" />
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full bg-transparent text-sm outline-none" dir="ltr" />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-cedar-muted">{locale === "ar" ? "كلمة المرور" : "Mot de passe"}</label>
                  <div className="flex items-center gap-2 rounded-xl border border-ivory-border bg-ivory px-3 py-2.5">
                    <KeyRound className="h-4 w-4 text-emerald-morocco" />
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full bg-transparent text-sm outline-none" dir="ltr" />
                  </div>
                </div>
                <button type="submit" className="w-full rounded-xl bg-emerald-morocco py-3 text-sm font-extrabold text-ivory hover:bg-emerald-deep">
                  {locale === "ar" ? "دخول إلى لوحة البائع" : "Accéder au cockpit vendeur"}
                </button>
              </form>
            )}

            {mode === "register" && (
              <form onSubmit={handleRegisterStart} className="space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input required type="text" placeholder={locale === "ar" ? "اسم الشركة بالعربية" : "Nom société (AR)"} value={companyAr} onChange={(e) => setCompanyAr(e.target.value)} className="rounded-xl border border-ivory-border bg-ivory px-3 py-2 text-sm outline-none" />
                  <input required type="text" placeholder={locale === "ar" ? "اسم الشركة بالفرنسية" : "Nom société (FR)"} value={companyFr} onChange={(e) => setCompanyFr(e.target.value)} className="rounded-xl border border-ivory-border bg-ivory px-3 py-2 text-sm outline-none" />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input required type="text" placeholder={locale === "ar" ? "اسم المسير" : "Nom du gérant"} value={ownerName} onChange={(e) => setOwnerName(e.target.value)} className="rounded-xl border border-ivory-border bg-ivory px-3 py-2 text-sm outline-none" />
                  <input required type="text" placeholder={locale === "ar" ? "المدينة" : "Ville"} value={city} onChange={(e) => setCity(e.target.value)} className="rounded-xl border border-ivory-border bg-ivory px-3 py-2 text-sm outline-none" />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <input required type="text" placeholder="RC-TTN-..." value={rcNumber} onChange={(e) => setRcNumber(e.target.value)} className="rounded-xl border border-ivory-border bg-ivory px-3 py-2 text-sm outline-none" dir="ltr" />
                  <input required type="text" placeholder="ICE (15 digits)" value={iceNumber} onChange={(e) => setIceNumber(e.target.value)} className="rounded-xl border border-ivory-border bg-ivory px-3 py-2 text-sm outline-none" dir="ltr" />
                  <input required type="text" placeholder="CIN (ex: L482910)" value={cinNumber} onChange={(e) => setCinNumber(e.target.value)} className="rounded-xl border border-ivory-border bg-ivory px-3 py-2 text-sm outline-none" dir="ltr" />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-brass bg-brass-mist/50 p-3 text-xs font-bold text-emerald-deep">
                    <Upload className="h-4 w-4 text-terracotta shrink-0" />
                    <span className="truncate">{rcDocName || (locale === "ar" ? "رفع السجل التجاري (PDF/JPG)" : "Joindre RC (PDF/JPG)")}</span>
                    <input type="file" className="hidden" onChange={(e) => setRcDocName(e.target.files?.[0]?.name || "")} />
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-brass bg-brass-mist/50 p-3 text-xs font-bold text-emerald-deep">
                    <Upload className="h-4 w-4 text-terracotta shrink-0" />
                    <span className="truncate">{cinDocName || (locale === "ar" ? "رفع البطاقة الوطنية (CIN)" : "Joindre CIN (PDF/JPG)")}</span>
                    <input type="file" className="hidden" onChange={(e) => setCinDocName(e.target.files?.[0]?.name || "")} />
                  </label>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input required type="email" placeholder="pro@entreprise.ma" value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-xl border border-ivory-border bg-ivory px-3 py-2 text-sm outline-none" dir="ltr" />
                  <input required type="tel" placeholder="+212 6..." value={phone} onChange={(e) => setPhone(e.target.value)} className="rounded-xl border border-ivory-border bg-ivory px-3 py-2 text-sm outline-none" dir="ltr" />
                </div>
                <button type="submit" className="w-full rounded-xl bg-emerald-morocco py-3 text-sm font-extrabold text-ivory hover:bg-emerald-deep">
                  {locale === "ar" ? "المتابعة للتحقق عبر OTP" : "Continuer vers OTP"}
                </button>
              </form>
            )}

            {mode === "otp" && (
              <form onSubmit={handleOtpComplete} className="space-y-4">
                <div className="rounded-2xl border border-brass bg-brass-mist p-4 text-xs text-emerald-deep">
                  <p className="font-bold">Demo OTP:</p>
                  <p className="mt-1 font-mono text-xl font-extrabold tracking-[0.25em]" dir="ltr">{generatedOtp}</p>
                </div>
                <input
                  type="text"
                  maxLength={6}
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  placeholder="______"
                  className="w-full rounded-xl border-2 border-emerald-morocco bg-ivory py-3 text-center font-mono text-2xl font-bold tracking-[0.4em] outline-none"
                  dir="ltr"
                />
                <button type="submit" className="w-full rounded-xl bg-emerald-morocco py-3 text-sm font-extrabold text-ivory">
                  {locale === "ar" ? "تأكيد وإرسال ملف البائع للإدارة" : "Valider & Soumettre le dossier"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
