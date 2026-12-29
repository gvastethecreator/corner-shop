import { createServer } from "node:http";
import { OrderController } from "./controllers/OrderController.js";
import { ProductController } from "./controllers/ProductController.js";
import { ExportController } from "./controllers/ExportController.js";
import { OrderServiceFactory } from "./services/OrderServiceFactory.js";
import { ProductService } from "./services/ProductService.js";
import { RepositoryFactory } from "./repositories/RepositoryFactory.js";
import { EventBus } from "./events/EventBus.js";
import { NotificationListener } from "./events/NotificationListener.js";
import { getConfig } from "./config/index.js";

export function createApp(options = {}) {
  const config = { ...getConfig(), ...options };
  const bus = new EventBus();
  const repository = RepositoryFactory.getInstance(config).createOrderRepository();
  const products = new ProductService();
  const orders = new OrderServiceFactory({ repository, products, bus, config }).create();
  new NotificationListener(bus).register();

  const controllers = [
    new ProductController(products),
    new OrderController(orders),
    new ExportController(orders),
  ];

  return createServer(async (request, response) => {
    const url = new URL(request.url, "http://localhost");
    for (const controller of controllers) {
      if (controller.matches(request.method, url)) {
        const result = await controller.execute(request, url);
        response.writeHead(result.status, { "content-type": result.type });
        response.end(result.body);
        return;
      }
    }
    response.writeHead(404, { "content-type": "application/json" });
    response.end(JSON.stringify({ error: "not found" }));
  });
}
