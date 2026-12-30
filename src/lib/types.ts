export type Locale = "ar" | "fr" | "tzm" | "en" | "es";

export type UserRole = "buyer" | "seller" | "admin";

export interface LocalizedText {
  ar: string;
  fr: string;
  tzm: string;
  en: string;
  es: string;
}

export interface PriceTier {
  minQty: number;
  maxQty: number | null;
  unitPriceMad: number;
  label?: string;
}

export interface InstallmentConfig {
  enabled: boolean;
  minOrderMad: number;
  downPaymentPercent: number; // e.g., 30
  allowedMonths: number[]; // e.g., [3, 6, 12]
  annualFeePercent: number; // e.g., 0 or 4
}

export interface SellerProfile {
  id: string;
  userId: string;
  companyName: LocalizedText;
  ownerName: string;
  email: string;
  phone: string;
  city: string;
  region: string;
  rcNumber: string; // Registre de Commerce
  iceNumber: string; // Identifiant Commun de l'Entreprise
  cinNumber: string; // Carte d'Identité Nationale
  rcDocName?: string;
  cinDocName?: string;
  verified: boolean;
  verificationStatus: "pending" | "approved" | "rejected";
  madeInMoroccoBadge: boolean;
  exportReady: boolean;
  rating: number;
  reviewCount: number;
  responseRate: number;
  yearsActive: number;
  walletBalanceMad: number;
  pendingPayoutMad: number;
  avatarColor: string;
  categories: string[];
  joinedAt: string;
}

export interface Category {
  id: string;
  slug: string;
  name: LocalizedText;
  description: LocalizedText;
  image: string;
  productCount: number;
  accentColor: string;
  iconName: string;
}

export interface Product {
  id: string;
  slug: string;
  sellerId: string;
  categorySlug: string;
  sku: string;
  name: LocalizedText;
  shortDesc: LocalizedText;
  description: LocalizedText;
  unit: LocalizedText;
  image: string;
  gallery: string[];
  moq: number;
  stock: number;
  leadTimeDays: number;
  samplePriceMad: number;
  madeInMorocco: boolean;
  featured: boolean;
  originCity: string;
  certifications: string[];
  specs: { key: LocalizedText; value: LocalizedText }[];
  priceTiers: PriceTier[];
  installment: InstallmentConfig;
  rating: number;
  reviewCount: number;
  soldCount: number;
  status: "active" | "draft" | "pending_review";
  createdAt: string;
}

export interface CartItem {
  id: string;
  productId: string;
  quantity: number;
  paymentMode: "cash" | "installment";
  installmentMonths: number;
  downPaymentPercent: number;
  isDraft?: boolean;
  note?: string;
}

export interface RFQRequest {
  id: string;
  buyerId: string;
  buyerName: string;
  buyerCompany: string;
  title: string;
  categorySlug: string;
  quantity: number;
  targetPriceMad: number;
  deliveryCity: string;
  installmentRequested: boolean;
  details: string;
  status: "open" | "quoted" | "awarded" | "closed";
  createdAt: string;
  quotes: RFQQuote[];
}

export interface RFQQuote {
  id: string;
  rfqId: string;
  sellerId: string;
  sellerName: string;
  unitPriceMad: number;
  leadTimeDays: number;
  installmentOffered: boolean;
  message: string;
  createdAt: string;
}

export interface InstallmentEntry {
  index: number;
  dueDate: string;
  amountMad: number;
  status: "paid" | "due" | "upcoming" | "overdue";
  paidAt?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  buyerId: string;
  buyerName: string;
  sellerId: string;
  sellerName: string;
  items: {
    productId: string;
    productName: string;
    sku: string;
    quantity: number;
    unitPriceMad: number;
    totalMad: number;
    image: string;
  }[];
  subtotalMad: number;
  shippingMad: number;
  totalMad: number;
  paymentMode: "cash" | "installment" | "sample";
  downPaymentMad: number;
  installmentMonths: number;
  installmentSchedule: InstallmentEntry[];
  status: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled";
  trackingCode: string;
  deliveryCity: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderRole: UserRole;
  senderName: string;
  text: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  buyerId: string;
  buyerName: string;
  sellerId: string;
  sellerName: string;
  productId?: string;
  productName?: string;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface Review {
  id: string;
  productId: string;
  sellerId: string;
  buyerId: string;
  buyerName: string;
  companyName: string;
  rating: number;
  comment: string;
  verifiedPurchase: boolean;
  createdAt: string;
}

export interface AuthUser {
  id: string;
  role: UserRole;
  fullName: string;
  email: string;
  phone: string;
  companyName?: string;
  city: string;
  verified: boolean;
  sellerId?: string;
  createdAt: string;
}

export interface WalletTransaction {
  id: string;
  sellerId: string;
  type: "credit" | "payout" | "escrow_release" | "installment_settlement";
  amountMad: number;
  description: string;
  reference: string;
  status: "completed" | "pending";
  createdAt: string;
}
