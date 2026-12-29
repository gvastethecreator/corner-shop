import test from "node:test";
import assert from "node:assert/strict";
import { startShop } from "../helpers/server.js";

test("lists the products", async (t) => {
  const { base } = await startShop(t);
  const response = await fetch(`${base}/products`);
  assert.equal(response.status, 200);
  assert.deepEqual((await response.json()).map((product) => product.sku), ["tea", "mug", "jam"]);
});

test("GET /products returns 200", async (t) => {
  const { base } = await startShop(t);
  assert.equal((await fetch(`${base}/products`)).status, 200);
});

test("an unknown route is a 404", async (t) => {
  const { base } = await startShop(t);
  assert.equal((await fetch(`${base}/nope`)).status, 404);
});
