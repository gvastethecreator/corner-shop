import { DiscountStrategy } from "./DiscountStrategy.js";

export class NoDiscountStrategy extends DiscountStrategy {
  apply(subtotal) {
    return subtotal;
  }
}
