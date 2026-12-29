import test from "node:test";
import assert from "node:assert/strict";
import { startShop } from "../helpers/server.js";
import { OrderBuilder } from "../helpers/builders.js";

test("creates an order and reads it back", async (t) => {
  const { base, post } = await startShop(t);
  const created = await post(new OrderBuilder().build());
  assert.equal(created.status, 201);
  const order = await created.json();
  const items = [{ sku: "tea", quantity: 1 }];
  assert.deepEqual(order, { id: order.id, customer: "ana", items, total: 4.35 });
  const read = await fetch(`${base}/orders/${order.id}`);
  assert.deepEqual(await read.json(), order);
});

test("POST /orders returns 201", async (t) => {
  const { post } = await startShop(t);
  assert.equal((await post(new OrderBuilder().build())).status, 201);
});

test("an order has a total", async (t) => {
  const { post } = await startShop(t);
  const items = [{ sku: "tea", quantity: 3 }];
  const response = await post(new OrderBuilder().withItems(items).build());
  assert.equal((await response.json()).total, 13.05);
});

test("a coupon lowers the total", async (t) => {
  const { post } = await startShop(t);
  const order = new OrderBuilder().withItems([{ sku: "mug", quantity: 2 }]).withCoupon("TEN");
  const response = await post(order.build());
  assert.equal((await response.json()).total, 22.5);
});

test("an unknown coupon is a 400", async (t) => {
  const { post } = await startShop(t);
  assert.equal((await post(new OrderBuilder().withCoupon("FREE").build())).status, 400);
});

test("an unknown product is a 404", async (t) => {
  const { post } = await startShop(t);
  const items = [{ sku: "yacht", quantity: 1 }];
  assert.equal((await post(new OrderBuilder().withItems(items).build())).status, 404);
});

test("an order without items is a 400", async (t) => {
  const { post } = await startShop(t);
  assert.equal((await post(new OrderBuilder().withItems([]).build())).status, 400);
});

test("a negative quantity is a 400", async (t) => {
  const { post } = await startShop(t);
  const items = [{ sku: "tea", quantity: -1 }];
  assert.equal((await post(new OrderBuilder().withItems(items).build())).status, 400);
});

test("a body that is not JSON is a 400", async (t) => {
  const { base } = await startShop(t);
  const response = await fetch(`${base}/orders`, { method: "POST", body: "{" });
  assert.equal(response.status, 400);
});

test("an unknown order is a 404", async (t) => {
  const { base } = await startShop(t);
  assert.equal((await fetch(`${base}/orders/nope`)).status, 404);
});
