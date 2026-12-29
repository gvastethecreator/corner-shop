export function round2(value) {
  return Number(value.toFixed(2));
}

export function toCurrency(value) {
  return "$" + round2(value).toFixed(2);
}
