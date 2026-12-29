import test from "node:test";
import assert from "node:assert/strict";
import { OrderMapper } from "../../src/mappers/OrderMapper.js";

const mapper = new OrderMapper();
const order = { id: "1", customer: "ana", items: [{ sku: "tea", quantity: 1 }], total: 4.35 };

test("maps to a response", () => {
  assert.deepEqual(mapper.toResponse(order), order);
});

test("maps to an entity", () => {
  assert.deepEqual(mapper.toEntity(order), order);
});

test("maps from an entity", () => {
  assert.deepEqual(mapper.fromEntity(order), order);
});
