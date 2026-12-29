import { randomUUID } from "node:crypto";
import { AppError } from "./AppError.js";
import { products } from "./products.js";

const couponPercents = { TEN: 10, HALF: 50 };

// Turns a request body into a priced order, or throws an AppError.
export function createOrder(input) {
  validate(input);
  const { customer, coupon } = input;
  const items = input.items.map(({ sku, quantity }) => ({ sku, quantity }));
  const total = roundMoney(subtotal(items) * (1 - discountPercent(coupon) / 100));
  return { id: randomUUID(), customer, items, coupon, total };
}

function validate(input) {
  if (input === null || typeof input !== "object") {
    throw new AppError(400, "order is required");
  }
  if (typeof input.customer !== "string" || input.customer.trim() === "") {
    throw new AppError(400, "customer is required");
  }
  if (!Array.isArray(input.items) || input.items.length === 0) {
    throw new AppError(400, "items are required");
  }
  for (const item of input.items) {
    if (!Number.isInteger(item?.quantity) || item.quantity < 1) {
      throw new AppError(400, "quantity must be a positive integer");
    }
  }
}

function subtotal(items) {
  let sum = 0;
  for (const { sku, quantity } of items) {
    const product = products.find((candidate) => candidate.sku === sku);
    if (!product) throw new AppError(404, `unknown product: ${sku}`);
    sum += product.price * quantity;
  }
  return roundMoney(sum);
}

function discountPercent(coupon) {
  if (!coupon) return 0;
  if (!Object.hasOwn(couponPercents, coupon)) {
    throw new AppError(400, `unknown coupon: ${coupon}`);
  }
  return couponPercents[coupon];
}

function roundMoney(value) {
  return Math.round(value * 100) / 100;
}
