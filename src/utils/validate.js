import { ValidationError } from "../errors/ValidationError.js";

export function validateOrder(order) {
  if (!order || typeof order !== "object") throw new ValidationError("order is required");
  if (!order.customer) throw new ValidationError("customer is required");
  if (!Array.isArray(order.items) || order.items.length === 0) {
    throw new ValidationError("items are required");
  }
  for (const item of order.items) {
    if (!Number.isInteger(item.quantity) || item.quantity < 1) {
      throw new ValidationError("quantity must be a positive integer");
    }
  }
}
