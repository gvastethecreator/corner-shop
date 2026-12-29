import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { OrderStore } from "../../src/OrderStore.js";

async function temporaryFile(t) {
  const folder = await mkdtemp(join(tmpdir(), "shop-"));
  t.after(() => rm(folder, { recursive: true, force: true }));
  return { folder, file: join(folder, "orders.json") };
}

test("json repository saves an order", async (t) => {
  const { file } = await temporaryFile(t);
  const store = new OrderStore(file);
  await store.save({ id: "1" });
  assert.deepEqual(await store.findById("1"), { id: "1" });
});

test("keeps both orders when two are saved at once", async (t) => {
  const { file, folder } = await temporaryFile(t);
  const store = new OrderStore(file);
  await Promise.all([store.save({ id: "1" }), store.save({ id: "2" })]);
  assert.equal((await store.findAll()).length, 2);
  assert.deepEqual(await readdir(folder), ["orders.json"]);
});

test("a damaged file is an error, not an empty shop", async (t) => {
  const { file } = await temporaryFile(t);
  await writeFile(file, "[{");
  const store = new OrderStore(file);
  await assert.rejects(store.findAll(), SyntaxError);
});
