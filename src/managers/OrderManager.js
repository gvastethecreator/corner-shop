import { randomUUID } from "node:crypto";
import { NotFoundError } from "../errors/NotFoundError.js";
import { validateOrder } from "../utils/validate.js";
import { OrderMapper } from "../mappers/OrderMapper.js";

export class OrderManager {
  constructor({ repository, pricing, discounts, bus }) {
    this.repository = repository;
    this.pricing = pricing;
    this.discounts = discounts;
    this.bus = bus;
    this.mapper = new OrderMapper();
  }

  async createOrder(order) {
    validateOrder(order);
    const subtotal = this.pricing.subtotal(order.items);
    const total = this.discounts.apply(subtotal, order.coupon);
    const saved = { id: randomUUID(), ...order, total };
    await this.repository.save(this.mapper.toEntity(saved));
    this.bus.emit("order.created", saved);
    return saved;
  }

  async getOrder(id) {
    const entity = await this.repository.findById(id);
    if (!entity) throw new NotFoundError(`unknown order: ${id}`);
    return this.mapper.fromEntity(entity);
  }

  async listOrders() {
    const entities = await this.repository.findAll();
    return entities.map((entity) => this.mapper.fromEntity(entity));
  }
}
