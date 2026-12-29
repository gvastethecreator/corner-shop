import { OrderService } from "./OrderService.js";
import { OrderManager } from "../managers/OrderManager.js";
import { PricingServiceFactory } from "./PricingServiceFactory.js";
import { DiscountService } from "./DiscountService.js";

export class OrderServiceFactory {
  constructor(dependencies) {
    this.dependencies = dependencies;
  }

  create() {
    const { repository, products, bus, config } = this.dependencies;
    const pricing = new PricingServiceFactory(config).create(products);
    const discounts = new DiscountService(config);
    const manager = new OrderManager({ repository, pricing, discounts, bus });
    return new OrderService(manager);
  }
}
