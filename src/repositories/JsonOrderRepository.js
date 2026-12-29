import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { BaseRepository } from "./BaseRepository.js";

export class JsonOrderRepository extends BaseRepository {
  constructor(file, { atomic }) {
    super();
    this.file = file;
    this.atomic = atomic;
    this.queue = Promise.resolve();
  }

  async save(order) {
    const write = this.queue.then(async () => {
      const orders = await this.findAll();
      orders.push(order);
      await this.write(orders);
    });
    this.queue = write.catch(() => {});
    return write;
  }

  async write(orders) {
    await mkdir(dirname(this.file), { recursive: true });
    if (!this.atomic) {
      await writeFile(this.file, JSON.stringify(orders));
      return;
    }
    const temporary = `${this.file}.tmp`;
    await writeFile(temporary, JSON.stringify(orders));
    await rename(temporary, this.file);
  }

  async findById(id) {
    const orders = await this.findAll();
    return orders.find((order) => order.id === id) ?? null;
  }

  async findAll() {
    try {
      return JSON.parse(await readFile(this.file, "utf8"));
    } catch (error) {
      if (error.code === "ENOENT") return [];
      throw error;
    }
  }
}
