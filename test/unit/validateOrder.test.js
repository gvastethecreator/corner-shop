import test from "node:test";
import assert from "node:assert/strict";
import { validateOrderInput } from "../../src/helpers/validateOrder.js";

const items = [{ sku: "tea", quantity: 1 }];

test("input: accepts a valid order", () => {
  assert.doesNotThrow(() => validateOrderInput({ customer: "ana", items }));
});

test("input: rejects a missing customer", () => {
  assert.throws(() => validateOrderInput({ items }), /customer is required/);
});

test("input: rejects missing items", () => {
  assert.throws(() => validateOrderInput({ customer: "ana" }), /items are required/);
});

test("input: rejects a zero quantity", () => {
  const order = { customer: "ana", items: [{ sku: "tea", quantity: 0 }] };
  assert.throws(() => validateOrderInput(order), /positive integer/);
});
