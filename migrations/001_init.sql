-- Initial schema for winter holiday checkout service
CREATE TABLE orders (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL,
    amount_inr INT NOT NULL,
    promo_code VARCHAR(32),
    legacy_tax_code VARCHAR(16),
    created_at TIMESTAMP NOT NULL
);

CREATE TABLE promo_cache (
    promo_code VARCHAR(32) PRIMARY KEY,
    discount_inr INT NOT NULL
);
