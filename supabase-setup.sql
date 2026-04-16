-- =============================================
-- Supabase SQL Editor에 복사해서 실행하세요
-- =============================================

CREATE TABLE products (
  id             UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name           TEXT NOT NULL,
  description    TEXT,
  price          INTEGER NOT NULL,
  original_price INTEGER,
  image_url      TEXT,
  affiliate_link TEXT NOT NULL,
  category       TEXT NOT NULL DEFAULT '기타',
  is_featured    BOOLEAN DEFAULT FALSE,
  sort_order     INTEGER DEFAULT 0,
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_products_category   ON products(category);
CREATE INDEX idx_products_created_at ON products(created_at DESC);
CREATE INDEX idx_products_price      ON products(price);
CREATE INDEX idx_products_featured   ON products(is_featured, sort_order);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read" ON products FOR SELECT USING (true);

-- 샘플 데이터 (선택사항)
INSERT INTO products (name, description, price, original_price, affiliate_link, category, is_featured) VALUES
(
  '[삼성전자] 갤럭시 버즈3 Pro 블루투스 이어폰',
  '노이즈 캔슬링, 고해상도 오디오 지원',
  189000,
  249000,
  'https://link.coupang.com/sample',
  '전자기기',
  true
),
(
  '다이슨 V15 디텍트 무선청소기',
  '레이저 먼지 감지, 강력한 흡입력',
  899000,
  1099000,
  'https://link.coupang.com/sample2',
  '생활가전',
  true
);
