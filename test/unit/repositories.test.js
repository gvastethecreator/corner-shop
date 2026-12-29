import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { BaseRepository } from "../../src/repositories/BaseRepository.js";
import { JsonOrderRepository } from "../../src/repositories/JsonOrderRepository.js";
import { MemoryOrderRepository } from "../../src/repositories/MemoryOrderRepository.js";

async function temporaryFile(t) {
  const folder = await mkdtemp(join(tmpdir(), "shop-"));
  t.after(() => rm(folder, { recursive: true, force: true }));
  return { folder, file: join(folder, "orders.json") };
}

test("the base repository is abstract", async () => {
  await assert.rejects(new BaseRepository().findAll(), /must be implemented/);
});

test("memory repository saves an order", async () => {
  const repository = new MemoryOrderRepository();
  await repository.save({ id: "1" });
  assert.deepEqual(await repository.findById("1"), { id: "1" });
});

test("json repository saves an order", async (t) => {
  const { file } = await temporaryFile(t);
  const repository = new JsonOrderRepository(file, { atomic: true });
  await repository.save({ id: "1" });
  assert.deepEqual(await repository.findById("1"), { id: "1" });
});

test("keeps both orders when two are saved at once", async (t) => {
  const { file, folder } = await temporaryFile(t);
  const repository = new JsonOrderRepository(file, { atomic: true });
  await Promise.all([repository.save({ id: "1" }), repository.save({ id: "2" })]);
  assert.equal((await repository.findAll()).length, 2);
  assert.deepEqual(await readdir(folder), ["orders.json"]);
});

test("a damaged file is an error, not an empty shop", async (t) => {
  const { file } = await temporaryFile(t);
  await writeFile(file, "[{");
  const repository = new JsonOrderRepository(file, { atomic: true });
  await assert.rejects(repository.findAll(), SyntaxError);
});
