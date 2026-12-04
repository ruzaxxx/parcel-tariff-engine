const BASE_FEE_RUB = 250;
const RATE_PER_KG_RUB = 85;

function calculateDeliveryCost(weightKg) {
  if (weightKg <= 0) {
    throw new Error('Parcel weight must be positive');
  }
  return BASE_FEE_RUB + Math.ceil(weightKg) * RATE_PER_KG_RUB;
}

module.exports = { calculateDeliveryCost };
