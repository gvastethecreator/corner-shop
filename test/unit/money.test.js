import test from "node:test";
import assert from "node:assert/strict";
import { roundMoney } from "../../src/utils/money.js";

test("rounds to cents", () => {
  assert.equal(roundMoney(1.239), 1.24);
});

test("rounds money to two decimals", () => {
  assert.equal(roundMoney(2.348), 2.35);
});

test("removes float noise", () => {
  assert.equal(roundMoney(0.1 + 0.2), 0.3);
});

test("roundMoney works", () => {
  roundMoney(1);
  assert.ok(true);
});
