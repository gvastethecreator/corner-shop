import test from "node:test";
import assert from "node:assert/strict";
import { deepClone } from "../../src/utils/index.js";
import { formatDate } from "../../src/helpers/dates.js";

test("clones an object", () => {
  const value = { a: { b: 1 } };
  assert.deepEqual(deepClone(value), value);
});

test("formats a date", () => {
  assert.equal(formatDate(new Date("2024-01-02T10:00:00Z")), "2024-01-02");
});
