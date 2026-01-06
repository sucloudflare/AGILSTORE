export function generateId(products) {
  if (products.length === 0) return 1;
  return Math.max(...products.map(p => p.id)) + 1;
}

export function isValidNumber(value) {
  return !isNaN(value) && Number(value) >= 0;
}
