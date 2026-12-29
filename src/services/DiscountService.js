import { roundMoney } from "../utils/money.js";
import { ValidationError } from "../errors/ValidationError.js";
import { PercentStrategy } from "../strategies/PercentStrategy.js";
import { NoDiscountStrategy } from "../strategies/NoDiscountStrategy.js";

const coupons = { TEN: 10, HALF: 50 };

export class DiscountService {
  constructor(config) {
    this.config = config;
  }

  apply(subtotal, coupon) {
    return roundMoney(this.strategyFor(coupon).apply(subtotal));
  }

  strategyFor(coupon) {
    if (!coupon) return new NoDiscountStrategy();
    if (!this.config.flags.newDiscounts) return new NoDiscountStrategy();
    if (!Object.hasOwn(coupons, coupon)) throw new ValidationError(`unknown coupon: ${coupon}`);
    return new PercentStrategy(coupons[coupon]);
  }
}
