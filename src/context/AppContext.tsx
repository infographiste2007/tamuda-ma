"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { UI_DICT, type UIStrings } from "@/lib/i18n";
import {
  SEED_CATEGORIES,
  SEED_CONVERSATIONS,
  SEED_ORDERS,
  SEED_PRODUCTS,
  SEED_REVIEWS,
  SEED_RFQS,
  SEED_SELLERS,
  SEED_WALLET_TXNS,
} from "@/lib/seed-data";
import type {
  AuthUser,
  CartItem,
  Category,
  Conversation,
  Locale,
  Order,
  Product,
  RFQQuote,
  RFQRequest,
  Review,
  SellerProfile,
  UserRole,
  WalletTransaction,
} from "@/lib/types";
import { calculateInstallmentPlan, getLocaleDir, getUnitPriceForQty, tLoc } from "@/lib/utils";

interface AppState {
  locale: Locale;
  dir: "rtl" | "ltr";
  t: UIStrings;
  setLocale: (loc: Locale) => void;
  user: AuthUser | null;
  loginUser: (user: AuthUser) => void;
  logoutUser: () => void;
  categories: Category[];
  sellers: SellerProfile[];
  products: Product[];
  cart: CartItem[];
  rfqs: RFQRequest[];
  orders: Order[];
  reviews: Review[];
  conversations: Conversation[];
  walletTxns: WalletTransaction[];
  chatOpen: boolean;
  activeSellerIdForChat: string | null;
  activeProductIdForChat: string | null;
  openChatWith: (sellerId: string, productId?: string) => void;
  closeChat: () => void;
  sendMessage: (sellerId: string, text: string, senderRole?: UserRole, productId?: string) => void;
  addToCart: (item: Omit<CartItem, "id">) => void;
  removeFromCart: (id: string) => void;
  updateCartQty: (id: string, qty: number) => void;
  placeOrderFromCart: (mode: "cash" | "installment", city: string, downPct?: number, months?: number) => Order | null;
  placeSampleOrder: (productId: string, city: string) => Order | null;
  payInstallmentEntry: (orderId: string, entryIndex: number) => void;
  updateOrderStatus: (orderId: string, status: Order["status"]) => void;
  submitRfq: (rfq: Omit<RFQRequest, "id" | "status" | "createdAt" | "quotes">) => void;
  submitRfqQuote: (rfqId: string, quote: Omit<RFQQuote, "id" | "rfqId" | "createdAt">) => void;
  addProduct: (product: Omit<Product, "id" | "createdAt" | "rating" | "reviewCount" | "soldCount">) => void;
  updateProductStock: (productId: string, stock: number) => void;
  updateSellerStatus: (sellerId: string, status: SellerProfile["verificationStatus"]) => void;
  registerSellerProfile: (seller: SellerProfile) => void;
  addReview: (review: Omit<Review, "id" | "createdAt">) => void;
  requestSellerPayout: (sellerId: string, amountMad: number) => void;
  toast: string | null;
  showToast: (msg: string) => void;
}

const STORAGE_KEY = "tamuda_ma_state_v1";

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("ar");
  const [user, setUser] = useState<AuthUser | null>(null);
  const [sellers, setSellers] = useState<SellerProfile[]>(SEED_SELLERS);
  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [rfqs, setRfqs] = useState<RFQRequest[]>(SEED_RFQS);
  const [orders, setOrders] = useState<Order[]>(SEED_ORDERS);
  const [reviews, setReviews] = useState<Review[]>(SEED_REVIEWS);
  const [conversations, setConversations] = useState<Conversation[]>(SEED_CONVERSATIONS);
  const [walletTxns, setWalletTxns] = useState<WalletTransaction[]>(SEED_WALLET_TXNS);
  const [chatOpen, setChatOpen] = useState(false);
  const [activeSellerIdForChat, setActiveSellerIdForChat] = useState<string | null>("seller-tetouan");
  const [activeProductIdForChat, setActiveProductIdForChat] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.locale) setLocaleState(parsed.locale);
        if (parsed.user) setUser(parsed.user);
        if (Array.isArray(parsed.sellers)) setSellers(parsed.sellers);
        if (Array.isArray(parsed.products)) setProducts(parsed.products);
        if (Array.isArray(parsed.cart)) setCart(parsed.cart);
        if (Array.isArray(parsed.rfqs)) setRfqs(parsed.rfqs);
        if (Array.isArray(parsed.orders)) setOrders(parsed.orders);
        if (Array.isArray(parsed.reviews)) setReviews(parsed.reviews);
        if (Array.isArray(parsed.conversations)) setConversations(parsed.conversations);
        if (Array.isArray(parsed.walletTxns)) setWalletTxns(parsed.walletTxns);
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    const dir = getLocaleDir(locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    document.documentElement.setAttribute("data-lang", locale);
  }, [locale]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ locale, user, sellers, products, cart, rfqs, orders, reviews, conversations, walletTxns })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [hydrated, locale, user, sellers, products, cart, rfqs, orders, reviews, conversations, walletTxns]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((prev) => (prev === msg ? null : prev)), 3200);
  };

  const setLocale = (loc: Locale) => {
    setLocaleState(loc);
  };

  const loginUser = (nextUser: AuthUser) => {
    setUser(nextUser);
  };

  const logoutUser = () => {
    setUser(null);
    fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
  };

  const openChatWith = (sellerId: string, productId?: string) => {
    setActiveSellerIdForChat(sellerId);
    setActiveProductIdForChat(productId || null);
    setChatOpen(true);
  };

  const closeChat = () => setChatOpen(false);

  const sendMessage = (sellerId: string, text: string, senderRole: UserRole = user?.role || "buyer", productId?: string) => {
    const clean = text.trim();
    if (!clean) return;
    const seller = sellers.find((s) => s.id === sellerId);
    const product = productId ? products.find((p) => p.id === productId) : undefined;
    const senderName = user?.fullName || (senderRole === "seller" ? seller?.ownerName || "المورد" : "زائر / تاجر");

    setConversations((prev) => {
      const existing = prev.find((c) => c.sellerId === sellerId);
      const msg = {
        id: `m-${Date.now()}`,
        conversationId: existing ? existing.id : `conv-${Date.now()}`,
        senderRole,
        senderName,
        text: clean,
        createdAt: new Date().toISOString(),
      };
      if (existing) {
        return prev.map((c) =>
          c.id === existing.id
            ? { ...c, updatedAt: new Date().toISOString(), messages: [...c.messages, msg] }
            : c
        );
      }
      const next: Conversation = {
        id: msg.conversationId,
        buyerId: user?.id || "guest-buyer",
        buyerName: user?.fullName || "زائر تجاري",
        sellerId,
        sellerName: tLoc(seller?.companyName, locale) || "مورد تمودة",
        productId,
        productName: product ? tLoc(product.name, locale) : undefined,
        updatedAt: new Date().toISOString(),
        messages: [msg],
      };
      return [next, ...prev];
    });
  };

  const addToCart = (item: Omit<CartItem, "id">) => {
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.productId === item.productId && Boolean(c.isDraft) === Boolean(item.isDraft));
      if (idx >= 0) {
        const clone = [...prev];
        clone[idx] = { ...clone[idx], ...item, quantity: clone[idx].quantity + item.quantity };
        return clone;
      }
      return [{ ...item, id: `cart-${Date.now()}` }, ...prev];
    });
    showToast(item.isDraft ? (locale === "ar" ? "تم حفظ مسودة الطلب بنجاح" : "Brouillon enregistré") : locale === "ar" ? "تمت إضافة المنتج إلى سلة الجملة" : "Ajouté au panier gros");
  };

  const removeFromCart = (id: string) => setCart((prev) => prev.filter((c) => c.id !== id));

  const updateCartQty = (id: string, qty: number) =>
    setCart((prev) => prev.map((c) => (c.id === id ? { ...c, quantity: Math.max(1, qty) } : c)));

  const placeOrderFromCart = (mode: "cash" | "installment", city: string, downPct = 30, months = 6): Order | null => {
    const activeItems = cart.filter((c) => !c.isDraft);
    if (activeItems.length === 0) return null;

    const lineItems = activeItems
      .map((ci) => {
        const p = products.find((prod) => prod.id === ci.productId);
        if (!p) return null;
        const tier = getUnitPriceForQty(p.priceTiers, ci.quantity);
        return {
          productId: p.id,
          productName: tLoc(p.name, locale),
          sku: p.sku,
          quantity: ci.quantity,
          unitPriceMad: tier.unitPriceMad,
          totalMad: tier.unitPriceMad * ci.quantity,
          image: p.image,
          sellerId: p.sellerId,
        };
      })
      .filter(Boolean) as Array<{
      productId: string;
      productName: string;
      sku: string;
      quantity: number;
      unitPriceMad: number;
      totalMad: number;
      image: string;
      sellerId: string;
    }>;

    const subtotal = lineItems.reduce((sum, item) => sum + item.totalMad, 0);
    const shipping = subtotal > 20000 ? 0 : 450;
    const total = subtotal + shipping;
    const sellerId = lineItems[0].sellerId;
    const seller = sellers.find((s) => s.id === sellerId);
    const plan = mode === "installment" ? calculateInstallmentPlan(total, downPct, months, 0, new Date()) : null;

    const order: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: `TMD-2026-${Math.floor(5000 + Math.random() * 4999)}`,
      buyerId: user?.id || "user-buyer-1",
      buyerName: user?.fullName || "أمين التازي",
      sellerId,
      sellerName: tLoc(seller?.companyName, locale) || "مورد تمودة",
      items: lineItems.map(({ sellerId: _s, ...rest }) => rest),
      subtotalMad: subtotal,
      shippingMad: shipping,
      totalMad: total,
      paymentMode: mode,
      downPaymentMad: plan ? plan.downPaymentMad : total,
      installmentMonths: plan ? months : 0,
      installmentSchedule: plan ? plan.schedule : [],
      status: "confirmed",
      trackingCode: `AMN-${Math.floor(1000000 + Math.random() * 8999999)}-MA`,
      deliveryCity: city,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setOrders((prev) => [order, ...prev]);
    setCart((prev) => prev.filter((c) => c.isDraft));
    showToast(locale === "ar" ? `تم تأكيد الطلب ${order.orderNumber}` : `Commande ${order.orderNumber} confirmée`);
    return order;
  };

  const placeSampleOrder = (productId: string, city: string): Order | null => {
    const p = products.find((prod) => prod.id === productId);
    if (!p) return null;
    const seller = sellers.find((s) => s.id === p.sellerId);
    const order: Order = {
      id: `ord-smp-${Date.now()}`,
      orderNumber: `SMP-2026-${Math.floor(1000 + Math.random() * 8999)}`,
      buyerId: user?.id || "user-buyer-1",
      buyerName: user?.fullName || "أمين التازي",
      sellerId: p.sellerId,
      sellerName: tLoc(seller?.companyName, locale) || "مورد تمودة",
      items: [
        {
          productId: p.id,
          productName: `[Sample] ${tLoc(p.name, locale)}`,
          sku: p.sku,
          quantity: 1,
          unitPriceMad: p.samplePriceMad,
          totalMad: p.samplePriceMad,
          image: p.image,
        },
      ],
      subtotalMad: p.samplePriceMad,
      shippingMad: 65,
      totalMad: p.samplePriceMad + 65,
      paymentMode: "sample",
      downPaymentMad: p.samplePriceMad + 65,
      installmentMonths: 0,
      installmentSchedule: [],
      status: "confirmed",
      trackingCode: `CTM-${Math.floor(1000000 + Math.random() * 8999999)}-MA`,
      deliveryCity: city,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setOrders((prev) => [order, ...prev]);
    showToast(locale === "ar" ? `تم طلب العينة بنجاح (${order.orderNumber})` : `Échantillon commandé (${order.orderNumber})`);
    return order;
  };

  const payInstallmentEntry = (orderId: string, entryIndex: number) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const schedule = o.installmentSchedule.map((entry) => {
          if (entry.index === entryIndex) {
            return { ...entry, status: "paid" as const, paidAt: new Date().toISOString().slice(0, 10) };
          }
          if (entry.index === entryIndex + 1 && entry.status === "upcoming") {
            return { ...entry, status: "due" as const };
          }
          return entry;
        });
        return { ...o, installmentSchedule: schedule };
      })
    );
    showToast(locale === "ar" ? "تم تسجيل أداء القسط بنجاح" : "Mensualité réglée avec succès");
  };

  const updateOrderStatus = (orderId: string, status: Order["status"]) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    showToast(locale === "ar" ? "تم تحديث حالة الطلب" : "Statut de commande mis à jour");
  };

  const submitRfq = (rfq: Omit<RFQRequest, "id" | "status" | "createdAt" | "quotes">) => {
    const next: RFQRequest = {
      ...rfq,
      id: `rfq-${Date.now()}`,
      status: "open",
      createdAt: new Date().toISOString().slice(0, 10),
      quotes: [],
    };
    setRfqs((prev) => [next, ...prev]);
    showToast(locale === "ar" ? "تم نشر طلب عرض السعر للموردين المعتمدين" : "Appel d'offres publié aux vendeurs");
  };

  const submitRfqQuote = (rfqId: string, quote: Omit<RFQQuote, "id" | "rfqId" | "createdAt">) => {
    setRfqs((prev) =>
      prev.map((r) =>
        r.id === rfqId
          ? {
              ...r,
              status: "quoted",
              quotes: [
                ...r.quotes,
                { ...quote, id: `q-${Date.now()}`, rfqId, createdAt: new Date().toISOString().slice(0, 10) },
              ],
            }
          : r
      )
    );
    showToast(locale === "ar" ? "تم إرسال عرض السعر إلى الزبون" : "Devis envoyé à l'acheteur");
  };

  const addProduct = (product: Omit<Product, "id" | "createdAt" | "rating" | "reviewCount" | "soldCount">) => {
    const next: Product = {
      ...product,
      id: `prod-${Date.now()}`,
      rating: 0,
      reviewCount: 0,
      soldCount: 0,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setProducts((prev) => [next, ...prev]);
    showToast(locale === "ar" ? "تم نشر المنتج الجديد بالجملة" : "Produit publié au catalogue gros");
  };

  const updateProductStock = (productId: string, stock: number) => {
    setProducts((prev) => prev.map((p) => (p.id === productId ? { ...p, stock: Math.max(0, stock) } : p)));
    showToast(locale === "ar" ? "تم تحديث المخزون" : "Stock mis à jour");
  };

  const updateSellerStatus = (sellerId: string, status: SellerProfile["verificationStatus"]) => {
    setSellers((prev) =>
      prev.map((s) => (s.id === sellerId ? { ...s, verificationStatus: status, verified: status === "approved" } : s))
    );
    showToast(locale === "ar" ? "تم تحديث حالة اعتماد البائع" : "Statut du vendeur mis à jour");
  };

  const registerSellerProfile = (seller: SellerProfile) => {
    setSellers((prev) => [seller, ...prev]);
  };

  const addReview = (review: Omit<Review, "id" | "createdAt">) => {
    const next: Review = {
      ...review,
      id: `rev-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setReviews((prev) => [next, ...prev]);
    showToast(locale === "ar" ? "شكراً! تم نشر تقييمك" : "Merci ! Avis publié");
  };

  const requestSellerPayout = (sellerId: string, amountMad: number) => {
    if (amountMad <= 0) return;
    setSellers((prev) =>
      prev.map((s) =>
        s.id === sellerId
          ? {
              ...s,
              walletBalanceMad: Math.max(0, s.walletBalanceMad - amountMad),
              pendingPayoutMad: s.pendingPayoutMad + amountMad,
            }
          : s
      )
    );
    setWalletTxns((prev) => [
      {
        id: `tx-${Date.now()}`,
        sellerId,
        type: "payout",
        amountMad: -amountMad,
        description: locale === "ar" ? "طلب تحويل بنكي للمحفظة" : "Demande de virement bancaire",
        reference: `BANK-${Math.floor(10000 + Math.random() * 89999)}`,
        status: "pending",
        createdAt: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
    showToast(locale === "ar" ? "تم إرسال طلب السحب البنكي بنجاح" : "Demande de retrait soumise");
  };

  return (
    <AppContext.Provider
      value={{
        locale,
        dir: getLocaleDir(locale),
        t: UI_DICT[locale],
        setLocale,
        user,
        loginUser,
        logoutUser,
        categories: SEED_CATEGORIES,
        sellers,
        products,
        cart,
        rfqs,
        orders,
        reviews,
        conversations,
        walletTxns,
        chatOpen,
        activeSellerIdForChat,
        activeProductIdForChat,
        openChatWith,
        closeChat,
        sendMessage,
        addToCart,
        removeFromCart,
        updateCartQty,
        placeOrderFromCart,
        placeSampleOrder,
        payInstallmentEntry,
        updateOrderStatus,
        submitRfq,
        submitRfqQuote,
        addProduct,
        updateProductStock,
        updateSellerStatus,
        registerSellerProfile,
        addReview,
        requestSellerPayout,
        toast,
        showToast,
      }}
    >
      {children}
      {toast && (
        <div className="fixed bottom-5 start-1/2 z-[100] -translate-x-1/2 rounded-full border border-brass/70 bg-emerald-deep px-6 py-3 text-sm font-semibold text-ivory shadow-morocco-lg animate-fade-up">
          <span className="me-2 inline-block text-brass">ⵣ</span>
          {toast}
        </div>
      )}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
