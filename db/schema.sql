-- Tamuda.ma Scalable PostgreSQL Schema (Ready for 100k+ Users & Orders)
-- Recommended extensions:
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE EXTENSION IF NOT EXISTS citext;

-- High-volume partitioning notes:
-- Partition `orders`, `wallet_transactions`, and `messages` by RANGE (created_at) yearly/quarterly
-- once volume exceeds 500k rows. Keep composite B-Tree indexes on (seller_id, status, created_at)
-- and GIN trigram indexes on product_translations(name) for fast Arabic/French/Tifinagh/EN/ES search.

CREATE TABLE users (
  id              TEXT PRIMARY KEY,
  role            TEXT NOT NULL CHECK (role IN ('buyer','seller','admin')),
  full_name       TEXT NOT NULL,
  email           CITEXT UNIQUE NOT NULL,
  phone           TEXT UNIQUE NOT NULL,
  password_hash   TEXT NOT NULL,
  city            TEXT NOT NULL,
  is_verified     BOOLEAN NOT NULL DEFAULT FALSE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE seller_profiles (
  id                  TEXT PRIMARY KEY,
  user_id             TEXT UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  company_name_json   JSONB NOT NULL,
  rc_number           TEXT UNIQUE NOT NULL,
  ice_number          TEXT UNIQUE NOT NULL,
  cin_number          TEXT NOT NULL,
  rc_doc_url          TEXT,
  cin_doc_url         TEXT,
  verification_status TEXT NOT NULL DEFAULT 'pending' CHECK (verification_status IN ('pending','approved','rejected')),
  made_in_morocco     BOOLEAN NOT NULL DEFAULT TRUE,
  export_ready        BOOLEAN NOT NULL DEFAULT FALSE,
  city                TEXT NOT NULL,
  region              TEXT NOT NULL,
  wallet_balance_mad  NUMERIC(14,2) NOT NULL DEFAULT 0,
  pending_payout_mad  NUMERIC(14,2) NOT NULL DEFAULT 0,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE products (
  id                   TEXT PRIMARY KEY,
  slug                 TEXT UNIQUE NOT NULL,
  sku                  TEXT UNIQUE NOT NULL,
  seller_id            TEXT NOT NULL REFERENCES seller_profiles(id),
  category_slug        TEXT NOT NULL,
  moq                  INTEGER NOT NULL,
  stock                INTEGER NOT NULL,
  lead_time_days       INTEGER NOT NULL,
  sample_price_mad     NUMERIC(12,2) NOT NULL,
  made_in_morocco      BOOLEAN NOT NULL DEFAULT TRUE,
  installment_enabled  BOOLEAN NOT NULL DEFAULT FALSE,
  down_payment_pct     INTEGER NOT NULL DEFAULT 30,
  allowed_months       INTEGER[] NOT NULL DEFAULT '{3,6}',
  status               TEXT NOT NULL DEFAULT 'active',
  created_at           TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE product_translations (
  id          TEXT PRIMARY KEY,
  product_id  TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  locale      TEXT NOT NULL CHECK (locale IN ('ar','fr','tzm','en','es')),
  name        TEXT NOT NULL,
  short_desc  TEXT NOT NULL,
  full_desc   TEXT NOT NULL,
  unit_label  TEXT NOT NULL,
  UNIQUE(product_id, locale)
);

CREATE INDEX idx_product_translations_name_trgm
  ON product_translations USING GIN (name gin_trgm_ops);

CREATE TABLE price_tiers (
  id              TEXT PRIMARY KEY,
  product_id      TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  min_qty         INTEGER NOT NULL,
  max_qty         INTEGER,
  unit_price_mad  NUMERIC(12,2) NOT NULL
);

CREATE TABLE orders (
  id                  TEXT PRIMARY KEY,
  order_number        TEXT UNIQUE NOT NULL,
  buyer_id            TEXT NOT NULL REFERENCES users(id),
  seller_id           TEXT NOT NULL REFERENCES seller_profiles(id),
  total_mad           NUMERIC(14,2) NOT NULL,
  payment_mode        TEXT NOT NULL CHECK (payment_mode IN ('cash','installment','sample')),
  down_payment_mad    NUMERIC(14,2) NOT NULL DEFAULT 0,
  installment_months  INTEGER NOT NULL DEFAULT 0,
  status              TEXT NOT NULL DEFAULT 'pending',
  tracking_code       TEXT,
  delivery_city       TEXT NOT NULL,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_orders_seller_status ON orders(seller_id, status, created_at DESC);
CREATE INDEX idx_orders_buyer ON orders(buyer_id, created_at DESC);

CREATE TABLE installment_entries (
  id          TEXT PRIMARY KEY,
  order_id    TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  idx         INTEGER NOT NULL,
  due_date    DATE NOT NULL,
  amount_mad  NUMERIC(12,2) NOT NULL,
  status      TEXT NOT NULL CHECK (status IN ('paid','due','upcoming','overdue')),
  paid_at     TIMESTAMPTZ
);

CREATE INDEX idx_installments_due ON installment_entries(status, due_date);
