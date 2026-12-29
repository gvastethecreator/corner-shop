import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createApp } from "../../src/app.js";

async function startShop(t) {
  const folder = await mkdtemp(join(tmpdir(), "shop-"));
  const dataFile = join(folder, "orders.json");
  const app = createApp(dataFile);
  await new Promise((resolve) => app.listen(0, "127.0.0.1", resolve));
  t.after(async () => {
    await new Promise((resolve) => app.close(resolve));
    await rm(folder, { recursive: true, force: true });
  });
  const base = `http://127.0.0.1:${app.address().port}`;
  const post = (body) => fetch(`${base}/orders`, { method: "POST", body });
  return { base, post, dataFile };
}

test("lists the products", async (t) => {
  const { base } = await startShop(t);
  const response = await fetch(`${base}/products`);
  assert.equal(response.status, 200);
  assert.deepEqual((await response.json()).map((product) => product.sku), ["tea", "mug", "jam"]);
});

test("creates an order and reads it back", async (t) => {
  const { base, post } = await startShop(t);
  const items = [{ sku: "tea", quantity: 3 }];
  const created = await post(JSON.stringify({ customer: "ana", items }));
  assert.equal(created.status, 201);
  const order = await created.json();
  assert.deepEqual(order, { id: order.id, customer: "ana", items, total: 13.05 });
  const read = await fetch(`${base}/orders/${order.id}`);
  assert.deepEqual(await read.json(), order);
});

test("exports the stored orders in the partner's format", async (t) => {
  const { base, dataFile } = await startShop(t);
  const items = [{ sku: "jam", quantity: 1 }];
  const orders = [
    { id: "1", customer: "eva", items, total: 6.1 },
    { id: "2", customer: "leo", items, coupon: "HALF", total: 3.05 },
  ];
  await writeFile(dataFile, JSON.stringify(orders));
  const byDefault = await fetch(`${base}/export`);
  assert.equal(byDefault.status, 200);
  assert.deepEqual(await byDefault.json(), orders);
  const forNorthwind = await fetch(`${base}/export?partner=northwind`);
  assert.equal(await forNorthwind.text(), "1;eva;6.1\n2;leo;3.05");
});

test("a damaged data file is an error, not an empty shop", async (t) => {
  const { post, dataFile } = await startShop(t);
  await writeFile(dataFile, "[{");
  const response = await post(
    JSON.stringify({ customer: "ana", items: [{ sku: "tea", quantity: 1 }] }),
  );
  assert.equal(response.status, 500);
  assert.equal(await readFile(dataFile, "utf8"), "[{");
});

test("a body that is not JSON is a 400", async (t) => {
  const { post } = await startShop(t);
  assert.equal((await post("{")).status, 400);
});

test("an unknown order is a 404", async (t) => {
  const { base } = await startShop(t);
  assert.equal((await fetch(`${base}/orders/nope`)).status, 404);
});

test("an unknown route is a 404", async (t) => {
  const { base } = await startShop(t);
  assert.equal((await fetch(`${base}/nope`)).status, 404);
});
