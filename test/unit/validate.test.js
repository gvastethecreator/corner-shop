import test from "node:test";
import assert from "node:assert/strict";
import { validateOrder } from "../../src/utils/validate.js";

const items = [{ sku: "tea", quantity: 1 }];

test("accepts a valid order", () => {
  assert.doesNotThrow(() => validateOrder({ customer: "ana", items }));
});

test("rejects a missing customer", () => {
  assert.throws(() => validateOrder({ items }), /customer is required/);
});

test("rejects missing items", () => {
  assert.throws(() => validateOrder({ customer: "ana" }), /items are required/);
});

test("rejects a zero quantity", () => {
  const order = { customer: "ana", items: [{ sku: "tea", quantity: 0 }] };
  assert.throws(() => validateOrder(order), /positive integer/);
});
