import { BaseController } from "./BaseController.js";

export class ProductController extends BaseController {
  constructor(productService) {
    super();
    this.productService = productService;
  }

  matches(method, url) {
    return method === "GET" && url.pathname === "/products";
  }

  async handle() {
    const products = await this.productService.getProducts();
    return this.json(200, products);
  }
}
