import { BaseRepository } from "./BaseRepository.js";

export class MemoryOrderRepository extends BaseRepository {
  constructor() {
    super();
    this.orders = new Map();
  }

  async save(order) {
    this.orders.set(order.id, order);
  }

  async findById(id) {
    return this.orders.get(id) ?? null;
  }

  async findAll() {
    return [...this.orders.values()];
  }
}
