import { ValidationError } from "../errors/ValidationError.js";

export function validateOrderInput(input) {
  if (input === null || typeof input !== "object") {
    throw new ValidationError("order is required");
  }
  if (typeof input.customer !== "string" || input.customer.trim() === "") {
    throw new ValidationError("customer is required");
  }
  if (!Array.isArray(input.items) || input.items.length === 0) {
    throw new ValidationError("items are required");
  }
  for (const item of input.items) {
    if (!Number.isInteger(item?.quantity) || item.quantity < 1) {
      throw new ValidationError("quantity must be a positive integer");
    }
  }
}
