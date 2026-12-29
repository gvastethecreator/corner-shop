import test from "node:test";
import assert from "node:assert/strict";
import { fromV1, toV1 } from "../../src/legacy/orderV1.js";

const v1 = { client: "ana", lines: [{ code: "tea", qty: 1 }] };
const v2 = { customer: "ana", items: [{ sku: "tea", quantity: 1 }] };

test("reads a v1 order", () => {
  assert.deepEqual(fromV1(v1), v2);
});

test("writes a v1 order", () => {
  assert.deepEqual(toV1(v2), v1);
});
