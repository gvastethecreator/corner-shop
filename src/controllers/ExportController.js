import { BaseController } from "./BaseController.js";
import { exportOrders } from "../exporters/index.js";

export class ExportController extends BaseController {
  constructor(orderService) {
    super();
    this.orderService = orderService;
  }

  matches(method, url) {
    return method === "GET" && url.pathname === "/export";
  }

  async handle(request, url) {
    const orders = await this.orderService.listOrders();
    const body = await exportOrders(orders, url.searchParams.get("partner"));
    return { status: 200, type: "text/plain", body };
  }
}
