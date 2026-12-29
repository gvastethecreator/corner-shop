import test from "node:test";
import assert from "node:assert/strict";
import { formatMoney } from "../../src/utils/index.js";

test("formats money", () => {
  assert.equal(formatMoney(3), "$3.00");
});

test("formats money with cents", () => {
  assert.equal(formatMoney(3.5), "$3.50");
});
