import { PricingService } from "./PricingService.js";
import { LegacyPricingService } from "./LegacyPricingService.js";

export class PricingServiceFactory {
  constructor(config) {
    this.config = config;
  }

  create(products) {
    if (this.config.flags.newPricing) return new PricingService(products);
    return new LegacyPricingService(products);
  }
}
