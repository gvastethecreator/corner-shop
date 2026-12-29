import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { OrderStore } from "../../src/OrderStore.js";

test("keeps both orders when two are saved at once", async (t) => {
  const folder = await mkdtemp(join(tmpdir(), "shop-"));
  t.after(() => rm(folder, { recursive: true, force: true }));
  const store = new OrderStore(join(folder, "orders.json"));
  await Promise.all([store.save({ id: "1" }), store.save({ id: "2" })]);
  assert.deepEqual(await store.findAll(), [{ id: "1" }, { id: "2" }]);
  assert.deepEqual(await readdir(folder), ["orders.json"]);
});
