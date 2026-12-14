const { calculateDeliveryCost } = require('./tariff_calculator');

const EXPRESS_SURCHARGE_FACTOR = 1.45;
const SAME_DAY_BONUS_RUB = 180;

function calculateExpressCost(weightKg, zone = 'local', sameDay = false) {
  const standard = calculateDeliveryCost(weightKg, zone);
  const baseExpress = Math.round(standard * EXPRESS_SURCHARGE_FACTOR);
  return sameDay ? baseExpress + SAME_DAY_BONUS_RUB : baseExpress;
}

module.exports = { calculateExpressCost, EXPRESS_SURCHARGE_FACTOR };
