import { NotFoundError } from "../errors/NotFoundError.js";
import { roundMoney } from "../utils/money.js";

export class PricingService {
  constructor(products) {
    this.products = products;
  }

  subtotal(items) {
    let sum = 0;
    for (const item of items) {
      const product = this.products.findBySku(item.sku);
      if (!product) throw new NotFoundError(`unknown product: ${item.sku}`);
      sum += product.price * item.quantity;
    }
    return roundMoney(sum);
  }
}
