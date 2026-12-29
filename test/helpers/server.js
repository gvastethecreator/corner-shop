import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createApp } from "../../src/app.js";

export async function startShop(t) {
  const folder = await mkdtemp(join(tmpdir(), "shop-"));
  const app = createApp({ dataFile: join(folder, "orders.json") });
  await new Promise((resolve) => app.listen(0, "127.0.0.1", resolve));
  t.after(async () => {
    await new Promise((resolve) => app.close(resolve));
    await rm(folder, { recursive: true, force: true });
  });
  const base = `http://127.0.0.1:${app.address().port}`;
  const post = (body) =>
    fetch(`${base}/orders`, { method: "POST", body: JSON.stringify(body) });
  return { base, post, folder };
}
