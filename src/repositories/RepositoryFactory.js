import { JsonOrderRepository } from "./JsonOrderRepository.js";
import { MemoryOrderRepository } from "./MemoryOrderRepository.js";

export class RepositoryFactory {
  static getInstance(config) {
    return new RepositoryFactory(config);
  }

  constructor(config) {
    this.config = config;
  }

  createOrderRepository() {
    switch (this.config.repository) {
      case "json":
        return new JsonOrderRepository(this.config.dataFile, {
          atomic: this.config.flags.atomicWrites,
        });
      case "memory":
        return new MemoryOrderRepository();
      default:
        throw new Error(`unknown repository: ${this.config.repository}`);
    }
  }
}
