import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

// Keeps every order in one JSON file.
export class OrderStore {
  constructor(file) {
    this.file = file;
    this.queue = Promise.resolve();
  }

  // Saves run one at a time: each one rewrites the whole file, so two at once would lose an order.
  async save(order) {
    const write = this.queue.then(async () => {
      const orders = await this.findAll();
      orders.push(order);
      await this.write(orders);
    });
    this.queue = write.catch(() => {});
    return write;
  }

  // The rename keeps the old file intact if the process stops halfway through a write.
  async write(orders) {
    await mkdir(dirname(this.file), { recursive: true });
    const temporary = `${this.file}.tmp`;
    await writeFile(temporary, JSON.stringify(orders));
    await rename(temporary, this.file);
  }

  async findById(id) {
    const orders = await this.findAll();
    return orders.find((order) => order.id === id);
  }

  async findAll() {
    let text;
    try {
      text = await readFile(this.file, "utf8");
    } catch (error) {
      if (error.code === "ENOENT") return [];
      throw error;
    }
    const orders = JSON.parse(text);
    if (!Array.isArray(orders)) throw new Error(`${this.file} is not a list of orders`);
    return orders;
  }
}
