import test from "node:test";
import assert from "node:assert/strict";
import { PricingService } from "../../src/services/PricingService.js";
import { LegacyPricingService } from "../../src/services/LegacyPricingService.js";
import { ProductService } from "../../src/services/ProductService.js";

const products = new ProductService();

test("multiplies price by quantity", () => {
  const pricing = new PricingService(products);
  assert.equal(pricing.subtotal([{ sku: "mug", quantity: 2 }]), 25);
});

test("multiplies price by quantity for tea", () => {
  const pricing = new PricingService(products);
  assert.equal(pricing.subtotal([{ sku: "tea", quantity: 2 }]), 8.7);
});

test("adds up several items", () => {
  const pricing = new PricingService(products);
  const items = [{ sku: "mug", quantity: 1 }, { sku: "jam", quantity: 1 }];
  assert.equal(pricing.subtotal(items), 18.6);
});

test("legacy pricing gives the same subtotal", () => {
  const pricing = new LegacyPricingService(products);
  assert.equal(pricing.subtotal([{ sku: "mug", quantity: 2 }]), 25);
});
