const { calculateDeliveryCost } = require('./tariff_calculator');

const EXPRESS_SURCHARGE_FACTOR = 1.45;

function calculateExpressCost(weightKg, zone = 'local') {
  const standard = calculateDeliveryCost(weightKg, zone);
  return Math.round(standard * EXPRESS_SURCHARGE_FACTOR);
}

module.exports = { calculateExpressCost, EXPRESS_SURCHARGE_FACTOR };
