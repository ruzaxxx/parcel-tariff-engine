const BASE_FEE_RUB = 250;
const RATE_PER_KG_RUB = 85;
const ZONE_MULTIPLIERS = {
  local: 1.0,
  regional: 1.35,
  federal: 1.8
};

function calculateDeliveryCost(weightKg, zone = 'local') {
  if (weightKg <= 0) {
    throw new Error('Parcel weight must be positive');
  }
  const multiplier = ZONE_MULTIPLIERS[zone] || ZONE_MULTIPLIERS.local;
  return Math.round((BASE_FEE_RUB + Math.ceil(weightKg) * RATE_PER_KG_RUB) * multiplier);
}

module.exports = { calculateDeliveryCost, ZONE_MULTIPLIERS };
