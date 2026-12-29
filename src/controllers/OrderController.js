import { BaseController } from "./BaseController.js";
import { validateOrderInput } from "../helpers/validateOrder.js";
import { OrderMapper } from "../mappers/OrderMapper.js";

export class OrderController extends BaseController {
  constructor(orderService) {
    super();
    this.orderService = orderService;
    this.mapper = new OrderMapper();
  }

  matches(method, url) {
    if (method === "POST" && url.pathname === "/orders") return true;
    return method === "GET" && /^\/orders\/[^/]+$/.test(url.pathname);
  }

  async handle(request, url) {
    if (request.method === "POST") {
      const input = await this.readBody(request);
      validateOrderInput(input);
      const order = await this.orderService.createOrder(this.mapper.toDomain(input));
      return this.json(201, this.mapper.toResponse(order));
    }
    const order = await this.orderService.getOrder(url.pathname.split("/")[2]);
    return this.json(200, this.mapper.toResponse(order));
  }
}
