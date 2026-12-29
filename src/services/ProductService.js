import { products } from "../data/products.js";

export class ProductService {
  async getProducts() {
    return products;
  }

  findBySku(sku) {
    return products.find((product) => product.sku === sku) ?? null;
  }
}
