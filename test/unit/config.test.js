import test from "node:test";
import assert from "node:assert/strict";
import { defaults } from "../../src/config/defaults.js";
import { flags } from "../../src/config/flags.js";

test("currency is USD", () => {
  assert.equal(defaults.currency, "USD");
});

test("port is 4000", () => {
  assert.equal(defaults.port, 4000);
});

test("every flag is on", () => {
  assert.deepEqual(Object.values(flags), [true, true, true, true]);
});
