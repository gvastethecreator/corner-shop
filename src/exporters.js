import { readFile } from "node:fs/promises";

const partnersFile = new URL("../config/partners.json", import.meta.url);

// The format names that config/partners.json can use.
const formats = {
  json: (orders) => JSON.stringify(orders),
  "legacy-csv": (orders) =>
    orders.map(({ id, customer, total }) => [id, customer, total].join(";")).join("\n"),
};

export async function exportOrders(orders, partner) {
  const { default: fallback, partners } = JSON.parse(await readFile(partnersFile, "utf8"));
  const format = Object.hasOwn(partners, partner ?? "") ? partners[partner] : fallback;
  return formats[format](orders);
}
