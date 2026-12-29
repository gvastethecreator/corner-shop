import test from "node:test";
import assert from "node:assert/strict";
import { createOrder } from "../../src/orders.js";

const items = [{ sku: "tea", quantity: 1 }];

test("input: accepts a valid order", () => {
  assert.doesNotThrow(() => createOrder({ customer: "ana", items }));
});

test("input: rejects a missing customer", () => {
  assert.throws(() => createOrder({ items }), /customer is required/);
});

test("input: rejects missing items", () => {
  assert.throws(() => createOrder({ customer: "ana" }), /items are required/);
});

test("input: rejects a zero quantity", () => {
  const order = { customer: "ana", items: [{ sku: "tea", quantity: 0 }] };
  assert.throws(() => createOrder(order), /positive integer/);
});
