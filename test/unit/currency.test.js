import test from "node:test";
import assert from "node:assert/strict";
import { round2, toCurrency } from "../../src/helpers/currency.js";

test("round2 rounds to cents", () => {
  assert.equal(round2(1.239), 1.24);
});

test("toCurrency adds a dollar sign", () => {
  assert.equal(toCurrency(3), "$3.00");
});
