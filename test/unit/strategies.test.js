import test from "node:test";
import assert from "node:assert/strict";
import { DiscountStrategy } from "../../src/strategies/DiscountStrategy.js";
import { PercentStrategy } from "../../src/strategies/PercentStrategy.js";
import { NoDiscountStrategy } from "../../src/strategies/NoDiscountStrategy.js";

test("PercentStrategy extends DiscountStrategy", () => {
  assert.ok(new PercentStrategy(10) instanceof DiscountStrategy);
});

test("PercentStrategy takes a percentage off", () => {
  assert.equal(new PercentStrategy(10).apply(100), 90);
});

test("NoDiscountStrategy returns the subtotal", () => {
  assert.equal(new NoDiscountStrategy().apply(100), 100);
});

test("DiscountStrategy is abstract", () => {
  assert.throws(() => new DiscountStrategy().apply(), /must be implemented/);
});
