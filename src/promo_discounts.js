const PROMO_RATES = {
  WELCOME10: 0.10,
  BULK15: 0.15,
  WINTER20: 0.20
};

function applyPromoCode(totalRub, code) {
  if (!code) return totalRub;
  const normalized = String(code).trim().toUpperCase();
  const discount = PROMO_RATES[normalized] || 0;
  return Math.round(totalRub * (1 - discount));
}

module.exports = { applyPromoCode, PROMO_RATES };
