import { readFile } from "node:fs/promises";

const file = new URL("../../config/partners.json", import.meta.url);

export async function exportOrders(orders, partner) {
  const { default: fallback, partners } = JSON.parse(await readFile(file, "utf8"));
  const name = Object.hasOwn(partners, partner ?? "") ? partners[partner] : fallback;
  const exporter = await import(`./${name}.js`);
  return exporter.write(orders);
}
