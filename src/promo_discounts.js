const PROMO_RATES = {
  WELCOME10: 0.10,
  BULK15: 0.15
};

function applyPromoCode(totalRub, code) {
  const discount = PROMO_RATES[code] || 0;
  return Math.round(totalRub * (1 - discount));
}

module.exports = { applyPromoCode, PROMO_RATES };
