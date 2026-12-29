import { round2 } from "../helpers/currency.js";

// Pricing before 2.0. Kept in case newPricing has to be switched off.
export class LegacyPricingService {
  constructor(products) {
    this.products = products;
  }

  subtotal(items) {
    const totals = items.map((item) => {
      const product = this.products.findBySku(item.sku);
      if (!product) return 0;
      return round2(product.price * item.quantity);
    });
    return round2(totals.reduce((sum, value) => sum + value, 0));
  }
}
