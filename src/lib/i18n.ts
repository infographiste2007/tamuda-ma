import type { Locale } from "./types";

export interface UIStrings {
  localeName: string;
  shortLabel: string;
  badgeMadeInMorocco: string;
  topRibbon: string;
  navHome: string;
  navCatalog: string;
  navInstallments: string;
  navRfq: string;
  navSellers: string;
  portalBuyer: string;
  portalSeller: string;
  portalAdmin: string;
  searchPlaceholder: string;
  searchButton: string;
  allCategories: string;
  popularSearches: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  heroStatSuppliers: string;
  heroStatProducts: string;
  heroStatCities: string;
  heroStatInstallment: string;
  sectionsCategories: string;
  sectionsCategoriesSub: string;
  sectionsBulkDeals: string;
  sectionsBulkDealsSub: string;
  sectionsInstallment: string;
  sectionsInstallmentSub: string;
  sectionsSellers: string;
  sectionsSellersSub: string;
  sectionsExport: string;
  sectionsExportSub: string;
  viewAll: string;
  minOrder: string;
  perUnit: string;
  fromPrice: string;
  installmentAvailable: string;
  downPayment: string;
  months: string;
  monthly: string;
  verifiedSupplier: string;
  exportReady: string;
  requestQuote: string;
  requestSample: string;
  contactSeller: string;
  addToCart: string;
  saveDraft: string;
  quantity: string;
  tierPricing: string;
  savePercent: string;
  leadTime: string;
  days: string;
  inStock: string;
  specs: string;
  reviews: string;
  installmentCalculator: string;
  installmentSummary: string;
  financedAmount: string;
  totalPayable: string;
  confirmInstallmentOrder: string;
  footerTagline: string;
  footerLinksPlatform: string;
  footerLinksPortals: string;
  footerLinksLegal: string;
  footerRights: string;
  separatePortalNotice: string;
}

export const LOCALES: { code: Locale; label: string; native: string; dir: "rtl" | "ltr" }[] = [
  { code: "ar", label: "AR", native: "العربية", dir: "rtl" },
  { code: "fr", label: "FR", native: "Français", dir: "ltr" },
  { code: "tzm", label: "ⵣ", native: "ⵜⴰⵎⴰⵣⵉⵖⵜ", dir: "ltr" },
  { code: "en", label: "EN", native: "English", dir: "ltr" },
  { code: "es", label: "ES", native: "Español", dir: "ltr" },
];

export const UI_DICT: Record<Locale, UIStrings> = {
  ar: {
    localeName: "العربية",
    shortLabel: "AR",
    badgeMadeInMorocco: "صُنع في المغرب",
    topRibbon: "بوابة التجارة المغربية الكبرى — جملة وتقسيط مباشر من المصانع والتعاونيات إلى باب متجرك",
    navHome: "الرئيسية",
    navCatalog: "سوق الجملة",
    navInstallments: "التقسيط",
    navRfq: "طلب عرض سعر",
    navSellers: "الموردون",
    portalBuyer: "فضاء الزبون",
    portalSeller: "فضاء البائع",
    portalAdmin: "الإدارة",
    searchPlaceholder: "ابحث عن زليج فاسي، زيت أركان بالجملة، منسوجات، ألواح شمسية...",
    searchButton: "ابحث بالجملة",
    allCategories: "جميع الفئات",
    popularSearches: "الأكثر بحثاً:",
    heroEyebrow: "ⵜⴰⵎⵓⴷⴰ · مستوحى من بوابة شمال المغرب (طنجة · تطوان)",
    heroTitle: "سوق الجملة والتقسيط المغربي بهوية أصيلة",
    heroSubtitle:
      "منصة B2B و B2C تربط المصانع والموردين المعتمدين في المغرب بالتجار والمشترين في المملكة وخارجها — بأسعار كمية متدرجة وخطط تقسيط شفافة.",
    heroCtaPrimary: "تصفّح عروض الجملة",
    heroCtaSecondary: "أرسل طلب عرض سعر (RFQ)",
    heroStatSuppliers: "مورد ومصنع معتمد",
    heroStatProducts: "منتج جملة متاح",
    heroStatCities: "مدينة مغربية مغطاة",
    heroStatInstallment: "دفعة أولى مرنة للتقسيط",
    sectionsCategories: "فئات الجملة الرئيسية",
    sectionsCategoriesSub: "مختارات مباشرة من المصانع المغربية ومستودعات التوريد الكبرى",
    sectionsBulkDeals: "عروض الكميات الكبيرة",
    sectionsBulkDealsSub: "كلما ارتفعت الكمية انخفض سعر الوحدة تلقائياً",
    sectionsInstallment: "تجهيز متجرك بالتقسيط الميسّر",
    sectionsInstallmentSub: "ادفع 30% كدفعة أولى وقسّط الباقي على 3 إلى 12 شهراً بعقد واضح وحماية مالية",
    sectionsSellers: "موردون مغاربة مميزون",
    sectionsSellersSub: "شركات ومصانع موثقة بالسجل التجاري والبطاقة الوطنية و ICE",
    sectionsExport: "جاهز للتصدير نحو أوروبا وإفريقيا",
    sectionsExportSub: "تصفّح تمودة بخمس لغات: العربية، الفرنسية، الأمازيغية (تيفيناغ)، الإنجليزية والإسبانية",
    viewAll: "عرض الكل",
    minOrder: "الحد الأدنى للطلب",
    perUnit: "للوحدة",
    fromPrice: "ابتداءً من",
    installmentAvailable: "متاح بالتقسيط",
    downPayment: "دفعة أولى",
    months: "أشهر",
    monthly: "شهرياً",
    verifiedSupplier: "مورد موثّق",
    exportReady: "جاهز للتصدير",
    requestQuote: "اطلب عرض سعر",
    requestSample: "اطلب عينة",
    contactSeller: "تواصل مع البائع",
    addToCart: "أضف للسلة",
    saveDraft: "حفظ كمسودة طلب",
    quantity: "الكمية المطلوبة",
    tierPricing: "التسعير المتدرج حسب الكمية",
    savePercent: "وفّر",
    leadTime: "مدة التجهيز والشحن",
    days: "أيام",
    inStock: "متوفر في المخزون",
    specs: "المواصفات التقنية",
    reviews: "تقييمات التجار",
    installmentCalculator: "حاسبة خطة التقسيط",
    installmentSummary: "جدول الأقساط المتوقع",
    financedAmount: "المبلغ المقسّط",
    totalPayable: "إجمالي المبلغ",
    confirmInstallmentOrder: "إتمام الطلب بالتقسيط",
    footerTagline: "أول منصة مغربية للجملة والتقسيط تجمع أصالة تطوان وطنجة بقوة التجارة الرقمية الحديثة.",
    footerLinksPlatform: "المنصة",
    footerLinksPortals: "البوابات المنفصلة",
    footerLinksLegal: "الثقة والاعتماد",
    footerRights: "جميع الحقوق محفوظة © 2026 Tamuda.ma — تمودة للتجارة الرقمية",
    separatePortalNotice: "بوابات منفصلة بصلاحيات وتصميم مستقل تماماً لكل من البائع، الزبون، والإدارة العامة.",
  },
  fr: {
    localeName: "Français",
    shortLabel: "FR",
    badgeMadeInMorocco: "Fabriqué au Maroc",
    topRibbon: "Le carrefour B2B & B2C marocain — Gros & Facilité directement des usines et coopératives",
    navHome: "Accueil",
    navCatalog: "Catalogue Gros",
    navInstallments: "Facilité",
    navRfq: "Appel d'offres",
    navSellers: "Fournisseurs",
    portalBuyer: "Espace Acheteur",
    portalSeller: "Espace Vendeur",
    portalAdmin: "Administration",
    searchPlaceholder: "Rechercher zellige de Fès, huile d'argan en gros, textiles, solaire...",
    searchButton: "Rechercher",
    allCategories: "Toutes catégories",
    popularSearches: "Recherches fréquentes :",
    heroEyebrow: "ⵜⴰⵎⵓⴷⴰ · Inspiré de l'architecture du Nord (Tanger · Tétouan)",
    heroTitle: "Le marché de gros & facilité 100% marocain",
    heroSubtitle:
      "Connectez vos commerces aux usines, coopératives et grossistes vérifiés au Maroc avec tarifs dégressifs par volume et échéanciers de paiement transparents.",
    heroCtaPrimary: "Explorer le catalogue gros",
    heroCtaSecondary: "Demander un devis (RFQ)",
    heroStatSuppliers: "Fournisseurs vérifiés",
    heroStatProducts: "Références en gros",
    heroStatCities: "Villes marocaines couvertes",
    heroStatInstallment: "Acompte flexible facilité",
    sectionsCategories: "Catégories de gros phares",
    sectionsCategoriesSub: "Approvisionnement direct depuis les bassins industriels du Royaume",
    sectionsBulkDeals: "Offres grands volumes",
    sectionsBulkDealsSub: "Le prix unitaire baisse automatiquement selon votre quantité",
    sectionsInstallment: "Équipez votre commerce par facilité",
    sectionsInstallmentSub: "Versez 30% d'acompte et étalez le solde sur 3 à 12 mois en toute clarté",
    sectionsSellers: "Fournisseurs marocains vérifiés",
    sectionsSellersSub: "Entreprises contrôlées via RC, ICE et CIN avec suivi qualité",
    sectionsExport: "Prêt pour l'export Europe & Afrique",
    sectionsExportSub: "Plateforme multilingue complète : Arabe, Français, Amazighe (Tifinagh), Anglais et Espagnol",
    viewAll: "Voir tout",
    minOrder: "MOQ minimum",
    perUnit: "/ unité",
    fromPrice: "À partir de",
    installmentAvailable: "Facilité dispo",
    downPayment: "Acompte",
    months: "mois",
    monthly: "/ mois",
    verifiedSupplier: "Vendeur vérifié",
    exportReady: "Prêt export",
    requestQuote: "Demander un devis",
    requestSample: "Commander un échantillon",
    contactSeller: "Contacter le vendeur",
    addToCart: "Ajouter au panier",
    saveDraft: "Sauver en brouillon",
    quantity: "Quantité",
    tierPricing: "Tarifs dégressifs par volume",
    savePercent: "Économisez",
    leadTime: "Délai de préparation",
    days: "jours",
    inStock: "En stock",
    specs: "Spécifications techniques",
    reviews: "Avis des acheteurs",
    installmentCalculator: "Simulateur de facilité",
    installmentSummary: "Échéancier prévisionnel",
    financedAmount: "Montant financé",
    totalPayable: "Total payable",
    confirmInstallmentOrder: "Confirmer avec facilité",
    footerTagline: "Première marketplace marocaine gros & facilité unissant l'héritage de Tétouan/Tanger au B2B moderne.",
    footerLinksPlatform: "Plateforme",
    footerLinksPortals: "Portails séparés",
    footerLinksLegal: "Confiance & Conformité",
    footerRights: "Tous droits réservés © 2026 Tamuda.ma — Maroc",
    separatePortalNotice: "Trois espaces totalement séparés : authentification, interface et permissions dédiées.",
  },
  tzm: {
    localeName: "ⵜⴰⵎⴰⵣⵉⵖⵜ",
    shortLabel: "ⵣ",
    badgeMadeInMorocco: "ⵉⵜⵜⵓⵙⴽⴰⵔ ⴳ ⵍⵎⵖⵔⵉⴱ",
    topRibbon: "ⵜⴰⵎⵓⴷⴰ — ⴰⴳⴰⴷⴰⵣ ⵏ ⵜⵏⵣⵣⵓⵜ ⵙ ⵜⵓⴳⵜ ⴷ ⵓⴱⴹⴰⵢ ⴳ ⵍⵎⵖⵔⵉⴱ",
    navHome: "ⴰⵙⵏⵓⴱⴳ",
    navCatalog: "ⴰⴳⴰⴷⴰⵣ",
    navInstallments: "ⴰⴱⴹⴰⵢ",
    navRfq: "ⵜⵓⵜⵜⵔⴰ ⵏ ⵡⴰⵜⵉⴳ",
    navSellers: "ⵉⵎⵣⵣⵏⵣⴰ",
    portalBuyer: "ⴰⵏⵙⴰ ⵏ ⵓⵎⵙⵖⵉ",
    portalSeller: "ⴰⵏⵙⴰ ⵏ ⵓⵎⵣⵣⵏⵣ",
    portalAdmin: "ⵜⴰⵎⵙⵙⵓⴳⵓⵔⵜ",
    searchPlaceholder: "ⵔⵣⵓ ⵅⴼ ⵣⵍⵍⵉⵊ, ⴰⵔⴳⴰⵏ, ⵉⵥⵟⵟⴰⵏ, ⵜⴰⴼⴰⵡⵜ...",
    searchButton: "ⵔⵣⵓ",
    allCategories: "ⴰⴽⴽⵯ ⵉⴳⵔⴰⵏ",
    popularSearches: "ⵉⵔⵣⵣⵓⵜⵏ:",
    heroEyebrow: "ⵜⴰⵎⵓⴷⴰ · ⵟⴰⵏⵊⴰ · ⵜⵉⵟⵟⴰⵡⵉⵏ",
    heroTitle: "ⴰⴳⴰⴷⴰⵣ ⴰⵎⵖⵔⴰⴱⵉ ⵏ ⵜⵏⵣⵣⵓⵜ ⵙ ⵜⵓⴳⵜ",
    heroSubtitle: "ⵉⵙⵎⵓⵏ ⵜⵉⵎⵙⵙⵓⵔⵉⵏ ⴷ ⵜⵎⵢⴰⵡⴰⵙⵉⵏ ⵏ ⵍⵎⵖⵔⵉⴱ ⴷ ⵉⵎⵙⵖⴰⵏ ⵙ ⵡⴰⵜⵉⴳⵏ ⵉⴼⵓⵍⴽⵉⵏ ⴷ ⵓⴱⴹⴰⵢ.",
    heroCtaPrimary: "ⵥⵕ ⵉⴼⴰⵔⵉⵙⵏ",
    heroCtaSecondary: "ⴰⵣⵏ ⵜⵓⵜⵜⵔⴰ (RFQ)",
    heroStatSuppliers: "ⵉⵎⵣⵣⵏⵣⴰ ⵉⵜⵜⵓⵙⵙⴰⵏⵏ",
    heroStatProducts: "ⵉⴼⴰⵔⵉⵙⵏ ⵏ ⵜⵓⴳⵜ",
    heroStatCities: "ⵜⵉⵎⴷⵉⵏⵉⵏ",
    heroStatInstallment: "ⵜⴰⴼⵔⵉⵙⵜ ⵜⴰⵎⵣⵡⴰⵔⵓⵜ",
    sectionsCategories: "ⵉⴳⵔⴰⵏ ⵏ ⵓⴳⴰⴷⴰⵣ",
    sectionsCategoriesSub: "ⵙ ⵓⵙⵔⵉⴷ ⵙⴳ ⵜⵎⵙⵙⵓⵔⵉⵏ ⵏ ⵍⵎⵖⵔⵉⴱ",
    sectionsBulkDeals: "ⵉⴼⴰⵔⵉⵙⵏ ⵙ ⵜⵓⴳⵜ",
    sectionsBulkDealsSub: "ⴰⵜⵉⴳ ⴰⵔ ⵉⵜⵜⵉⴷⵔⵓⵙ ⵙ ⵜⵎⵔⵏⵉⵡⵜ ⵏ ⵡⵓⵟⵟⵓⵏ",
    sectionsInstallment: "ⵙⵖ ⵙ ⵓⴱⴹⴰⵢ",
    sectionsInstallmentSub: "ⴼⴽ 30% ⴷ ⵜⴱⴹⵓⵜ ⵎⴰ ⴷ ⵉⵖⴰⵎⴰⵏ ⵅⴼ 3 ⴰⵔ 12 ⵏ ⵡⴰⵢⵢⵓⵔ",
    sectionsSellers: "ⵉⵎⵣⵣⵏⵣⴰ ⵉⵎⵖⵔⴰⴱⵉⵢⵏ",
    sectionsSellersSub: "ⵜⵉⵎⵙⵙⵓⵔⵉⵏ ⵙ ⵡⴰⵔⵔⴰⵜⵏ ⵓⵏⵚⵉⴱⵏ",
    sectionsExport: "ⵉⵎⵓⵜⵜⵉ ⵉ ⵜⵙⴱⴱⴰⴱⵜ ⵏ ⴱⵕⵕⴰ",
    sectionsExportSub: "ⵙⵎⵎⵓⵙⵜ ⵜⵓⵜⵍⴰⵢⵉⵏ: ⵜⴰⵄⵔⴰⴱⵜ, ⵜⴰⴼⵕⴰⵏⵙⵉⵙⵜ, ⵜⴰⵎⴰⵣⵉⵖⵜ, ⵜⴰⵏⴳⵍⵉⵣⵜ, ⵜⴰⵙⴱⵏⵢⵓⵍⵉⵜ",
    viewAll: "ⵥⵕ ⴰⴽⴽⵯ",
    minOrder: "ⴰⴷⴷⴰⵢ",
    perUnit: "/ ⵢⴰⵏ",
    fromPrice: "ⵙⴳ",
    installmentAvailable: "ⵉⵍⵍⴰ ⵓⴱⴹⴰⵢ",
    downPayment: "ⵜⴰⴼⵔⵉⵙⵜ",
    months: "ⴰⵢⵢⵓⵔⵏ",
    monthly: "/ ⴰⵢⵢⵓⵔ",
    verifiedSupplier: "ⵉⵜⵜⵓⵙⵙⴰⵏ",
    exportReady: "ⵉ ⵓⵙⵙⵓⴼⵖ",
    requestQuote: "ⵜⵓⵜⵜⵔⴰ ⵏ ⵡⴰⵜⵉⴳ",
    requestSample: "ⵜⵓⵜⵜⵔⴰ ⵏ ⵓⵎⴷⵢⴰ",
    contactSeller: "ⵎⵙⴰⵡⴰⴹ ⴷ ⵓⵎⵣⵣⵏⵣ",
    addToCart: "ⵔⵏⵓ ⵖⵔ ⵜⵙⵍⵍⴰⵜ",
    saveDraft: "ⵃⴹⵓ",
    quantity: "ⵜⴰⵙⵎⴽⵜⴰ",
    tierPricing: "ⴰⵜⵉⴳ ⵙ ⵜⵙⵎⴽⵜⴰ",
    savePercent: "ⵃⴹⵓ",
    leadTime: "ⴰⴽⵓⴷ",
    days: "ⵓⵙⵙⴰⵏ",
    inStock: "ⵉⵍⵍⴰ",
    specs: "ⵜⵉⴼⵔⵉⵙⵉⵏ",
    reviews: "ⵉⵙⵡⵉⵏⴳⵉⵎⵏ",
    installmentCalculator: "ⴰⵎⵙⵉⴹⵏ ⵏ ⵓⴱⴹⴰⵢ",
    installmentSummary: "ⵜⴰⴼⵍⵡⵉⵜ ⵏ ⵓⴱⴹⴰⵢ",
    financedAmount: "ⴰⵜⵉⴳ ⵉⵜⵜⵓⴱⴹⴰⵏ",
    totalPayable: "ⴰⵜⵉⴳ ⴰⵎⴰⵜⴰⵢ",
    confirmInstallmentOrder: "ⵙⵙⵏⵜⵎ ⵙ ⵓⴱⴹⴰⵢ",
    footerTagline: "ⵜⴰⵎⵓⴷⴰ — ⴰⴳⴰⴷⴰⵣ ⴰⵎⵖⵔⴰⴱⵉ ⵏ ⵜⵏⵣⵣⵓⵜ ⵙ ⵜⵓⴳⵜ ⴷ ⵓⴱⴹⴰⵢ.",
    footerLinksPlatform: "ⴰⵏⵙⴰ",
    footerLinksPortals: "ⵉⵏⵙⴰⵜⵏ",
    footerLinksLegal: "ⵜⴰⴼⵍⵙⵜ",
    footerRights: "© 2026 Tamuda.ma — ⵣ ⵍⵎⵖⵔⵉⴱ",
    separatePortalNotice: "ⵉⵏⵙⴰⵜⵏ ⵉⵎⵣⴰⵔⴰⵢⵏ ⵉ ⵓⵎⵣⵣⵏⵣ ⴷ ⵓⵎⵙⵖⵉ ⴷ ⵜⵎⵙⵙⵓⴳⵓⵔⵜ.",
  },
  en: {
    localeName: "English",
    shortLabel: "EN",
    badgeMadeInMorocco: "Made in Morocco",
    topRibbon: "Morocco's premier B2B & B2C wholesale & installment marketplace — direct from factories & cooperatives",
    navHome: "Home",
    navCatalog: "Wholesale",
    navInstallments: "Installments",
    navRfq: "Post RFQ",
    navSellers: "Suppliers",
    portalBuyer: "Buyer Portal",
    portalSeller: "Seller Portal",
    portalAdmin: "Admin",
    searchPlaceholder: "Search Fez zellige, bulk argan oil, Atlas textiles, solar panels...",
    searchButton: "Search",
    allCategories: "All Categories",
    popularSearches: "Trending:",
    heroEyebrow: "ⵜⴰⵎⵓⴷⴰ · Inspired by Tangier & Tetouan architecture",
    heroTitle: "Authentic Moroccan wholesale & installment trade",
    heroSubtitle:
      "Connect directly with verified Moroccan factories, cooperatives, and distributors. Transparent tiered bulk pricing, export readiness, and flexible 3–12 month installments.",
    heroCtaPrimary: "Browse Wholesale Deals",
    heroCtaSecondary: "Submit RFQ",
    heroStatSuppliers: "Verified Suppliers",
    heroStatProducts: "Wholesale SKUs",
    heroStatCities: "Moroccan Cities",
    heroStatInstallment: "Flexible Down Payment",
    sectionsCategories: "Core Wholesale Categories",
    sectionsCategoriesSub: "Sourced directly from Morocco's industrial hubs and artisan guilds",
    sectionsBulkDeals: "High-Volume Bulk Deals",
    sectionsBulkDealsSub: "Unit price drops automatically as your order quantity grows",
    sectionsInstallment: "Stock your business on installments",
    sectionsInstallmentSub: "Pay 30% upfront and split the remaining balance over 3 to 12 transparent months",
    sectionsSellers: "Featured Moroccan Suppliers",
    sectionsSellersSub: "Businesses verified with RC, ICE, and National ID credentials",
    sectionsExport: "Built for Global Export",
    sectionsExportSub: "Full 5-language commerce CMS: Arabic, French, Amazigh (Tifinagh), English & Spanish",
    viewAll: "View all",
    minOrder: "Min. order (MOQ)",
    perUnit: "/ unit",
    fromPrice: "From",
    installmentAvailable: "Installment ready",
    downPayment: "Down payment",
    months: "months",
    monthly: "/ mo",
    verifiedSupplier: "Verified Seller",
    exportReady: "Export Ready",
    requestQuote: "Request Quote",
    requestSample: "Order Sample",
    contactSeller: "Chat with Seller",
    addToCart: "Add to Cart",
    saveDraft: "Save Draft",
    quantity: "Quantity",
    tierPricing: "Tiered Volume Pricing",
    savePercent: "Save",
    leadTime: "Lead time",
    days: "days",
    inStock: "In Stock",
    specs: "Technical Specifications",
    reviews: "Buyer Reviews",
    installmentCalculator: "Installment Calculator",
    installmentSummary: "Estimated Payment Schedule",
    financedAmount: "Financed Amount",
    totalPayable: "Total Payable",
    confirmInstallmentOrder: "Place Installment Order",
    footerTagline: "Morocco's authentic B2B wholesale & installment trade gateway connecting North African craft to global buyers.",
    footerLinksPlatform: "Platform",
    footerLinksPortals: "Separate Portals",
    footerLinksLegal: "Trust & Compliance",
    footerRights: "All rights reserved © 2026 Tamuda.ma — Morocco",
    separatePortalNotice: "Distinct portals with independent authentication, theme, and permissions for sellers, buyers, and admin.",
  },
  es: {
    localeName: "Español",
    shortLabel: "ES",
    badgeMadeInMorocco: "Hecho en Marruecos",
    topRibbon: "Plataforma marroquí B2B & B2C al por mayor y a plazos — directo de fábricas y cooperativas",
    navHome: "Inicio",
    navCatalog: "Mayorista",
    navInstallments: "A plazos",
    navRfq: "Cotización RFQ",
    navSellers: "Proveedores",
    portalBuyer: "Portal Comprador",
    portalSeller: "Portal Vendedor",
    portalAdmin: "Administración",
    searchPlaceholder: "Buscar zellige de Fez, aceite de argán, textiles, solar...",
    searchButton: "Buscar",
    allCategories: "Todas las categorías",
    popularSearches: "Más buscados:",
    heroEyebrow: "ⵜⴰⵎⵓⴷⴰ · Inspirado en la arquitectura de Tánger y Tetuán",
    heroTitle: "Comercio marroquí al por mayor y a plazos",
    heroSubtitle:
      "Conecta directamente con fábricas y proveedores verificados en Marruecos. Precios escalonados por volumen, listos para exportación y planes de pago flexibles.",
    heroCtaPrimary: "Ver catálogo mayorista",
    heroCtaSecondary: "Solicitar cotización (RFQ)",
    heroStatSuppliers: "Proveedores verificados",
    heroStatProducts: "Productos mayoristas",
    heroStatCities: "Ciudades de Marruecos",
    heroStatInstallment: "Entrada flexible",
    sectionsCategories: "Categorías mayoristas clave",
    sectionsCategoriesSub: "Suministro directo desde los polos industriales de Marruecos",
    sectionsBulkDeals: "Ofertas por volumen",
    sectionsBulkDealsSub: "El precio unitario baja automáticamente según la cantidad",
    sectionsInstallment: "Compra a plazos para tu negocio",
    sectionsInstallmentSub: "Paga el 30% inicial y financia el resto de 3 a 12 meses con total transparencia",
    sectionsSellers: "Proveedores marroquíes destacados",
    sectionsSellersSub: "Empresas validadas con RC, ICE y documento nacional",
    sectionsExport: "Listo para exportación",
    sectionsExportSub: "CMS completo en 5 idiomas: árabe, francés, amazigh (tifinagh), inglés y español",
    viewAll: "Ver todo",
    minOrder: "Pedido mín. (MOQ)",
    perUnit: "/ unidad",
    fromPrice: "Desde",
    installmentAvailable: "Pago a plazos",
    downPayment: "Entrada",
    months: "meses",
    monthly: "/ mes",
    verifiedSupplier: "Proveedor verificado",
    exportReady: "Listo exportación",
    requestQuote: "Pedir cotización",
    requestSample: "Pedir muestra",
    contactSeller: "Contactar vendedor",
    addToCart: "Añadir al carrito",
    saveDraft: "Guardar borrador",
    quantity: "Cantidad",
    tierPricing: "Precios por volumen",
    savePercent: "Ahorra",
    leadTime: "Plazo de entrega",
    days: "días",
    inStock: "En stock",
    specs: "Especificaciones técnicas",
    reviews: "Reseñas de compradores",
    installmentCalculator: "Calculadora de plazos",
    installmentSummary: "Calendario de pagos",
    financedAmount: "Importe financiado",
    totalPayable: "Total a pagar",
    confirmInstallmentOrder: "Confirmar a plazos",
    footerTagline: "El mercado mayorista marroquí que une la herencia de Tetuán y Tánger con la exportación digital.",
    footerLinksPlatform: "Plataforma",
    footerLinksPortals: "Portales separados",
    footerLinksLegal: "Confianza",
    footerRights: "Todos los derechos reservados © 2026 Tamuda.ma — Marruecos",
    separatePortalNotice: "Portales independientes para vendedores, compradores y administración.",
  },
};
