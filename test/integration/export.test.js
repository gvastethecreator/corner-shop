import test from "node:test";
import assert from "node:assert/strict";
import { startShop } from "../helpers/server.js";
import { OrderBuilder } from "../helpers/builders.js";

test("exports JSON by default", async (t) => {
  const { base, post } = await startShop(t);
  await post(new OrderBuilder().build());
  const orders = await (await fetch(`${base}/export`)).json();
  assert.equal(orders.length, 1);
});

test("export returns 200", async (t) => {
  const { base } = await startShop(t);
  assert.equal((await fetch(`${base}/export`)).status, 200);
});
