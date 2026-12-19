-- Cleanup unused tax column and refresh promo cache before peak week
CREATE INDEX idx_orders_winter_promo ON orders (promo_code);
ALTER TABLE orders DROP COLUMN legacy_tax_code;
DELETE FROM promo_cache;
