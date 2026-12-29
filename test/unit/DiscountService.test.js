import test from "node:test";
import assert from "node:assert/strict";
import { DiscountService } from "../../src/services/DiscountService.js";
import { flags } from "../../src/config/flags.js";

const discounts = new DiscountService({ flags });

test("TEN takes ten percent off", () => {
  assert.equal(discounts.apply(100, "TEN"), 90);
});

test("applies the TEN coupon", () => {
  assert.equal(discounts.apply(50, "TEN"), 45);
});

test("HALF takes half off", () => {
  assert.equal(discounts.apply(100, "HALF"), 50);
});

test("no coupon, no discount", () => {
  assert.equal(discounts.apply(100), 100);
});

test("rejects an unknown coupon", () => {
  assert.throws(() => discounts.apply(100, "FREE"), /unknown coupon/);
});
