import test from "node:test";
import assert from "node:assert/strict";
import { createOrder } from "../../src/orders.js";

const totalOf = (items) => createOrder({ customer: "ana", items }).total;

test("multiplies price by quantity", () => {
  assert.equal(totalOf([{ sku: "mug", quantity: 2 }]), 25);
});

test("multiplies price by quantity for tea", () => {
  assert.equal(totalOf([{ sku: "tea", quantity: 2 }]), 8.7);
});

test("adds up several items", () => {
  assert.equal(totalOf([{ sku: "mug", quantity: 1 }, { sku: "jam", quantity: 1 }]), 18.6);
});
