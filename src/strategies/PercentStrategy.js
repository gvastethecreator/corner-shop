import { DiscountStrategy } from "./DiscountStrategy.js";

export class PercentStrategy extends DiscountStrategy {
  constructor(percent) {
    super();
    this.percent = percent;
  }

  apply(subtotal) {
    return subtotal * (1 - this.percent / 100);
  }
}
