import test from "node:test";
import assert from "node:assert/strict";
import { createOrder } from "../../src/orders.js";

const tea = { sku: "tea", quantity: 1 };
const mugs = { sku: "mug", quantity: 2 };
const jam = { sku: "jam", quantity: 1 };

const order = (items, coupon) => ({ customer: "ana", items, coupon });
const totalOf = (items, coupon) => createOrder(order(items, coupon)).total;

test("adds up several items", () => {
  assert.equal(totalOf([mugs, jam]), 31.1);
});

test("a coupon takes its percentage off", () => {
  assert.equal(totalOf([mugs], "TEN"), 22.5);
  assert.equal(totalOf([mugs], "HALF"), 12.5);
});

test("rounds a discounted total to cents", () => {
  assert.equal(totalOf([tea], "TEN"), 3.91);
});

const rejected = [
  ["no customer", { items: [tea] }, 400, "customer is required"],
  ["no items", { customer: "ana" }, 400, "items are required"],
  ["an empty item list", order([]), 400, "items are required"],
  ["a zero quantity", order([{ ...tea, quantity: 0 }]), 400, "quantity must be a positive integer"],
  ["a negative quantity", order([{ ...tea, quantity: -1 }]), 400, "quantity must be a positive integer"],
  ["an unknown product", order([{ sku: "yacht", quantity: 1 }]), 404, "unknown product: yacht"],
  ["an unknown coupon", order([tea], "FREE"), 400, "unknown coupon: FREE"],
];

for (const [problem, input, status, message] of rejected) {
  test(`rejects ${problem}`, () => {
    assert.throws(() => createOrder(input), { status, message });
  });
}
