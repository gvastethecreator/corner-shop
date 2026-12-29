import test from "node:test";
import assert from "node:assert/strict";
import { createOrder } from "../../src/orders.js";

const totalOfMugs = (quantity, coupon) =>
  createOrder({ customer: "ana", items: [{ sku: "mug", quantity }], coupon }).total;

test("TEN takes ten percent off", () => {
  assert.equal(totalOfMugs(2, "TEN"), 22.5);
});

test("applies the TEN coupon", () => {
  assert.equal(totalOfMugs(4, "TEN"), 45);
});

test("HALF takes half off", () => {
  assert.equal(totalOfMugs(2, "HALF"), 12.5);
});

test("no coupon, no discount", () => {
  assert.equal(totalOfMugs(2), 25);
});

test("rejects an unknown coupon", () => {
  assert.throws(() => totalOfMugs(2, "FREE"), /unknown coupon/);
});

test("rounds a discounted total to cents", () => {
  const items = [{ sku: "tea", quantity: 1 }];
  assert.equal(createOrder({ customer: "ana", items, coupon: "TEN" }).total, 3.91);
});
