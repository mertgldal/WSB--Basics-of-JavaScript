function shippingCost(weightKg, isMember) {
  let cost;
  if (weightKg < 1) cost = 10;
  else if (weightKg <= 5) cost = 20;
  else cost = 30;

  if (isMember) {
    cost = cost * 0.8; // -20%
  }
  return cost;
}

console.log(shippingCost(0.5, false)); // 10
console.log(shippingCost(2, true));    // 16