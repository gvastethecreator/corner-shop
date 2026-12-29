import { createServer } from "node:http";
import { AppError } from "./AppError.js";
import { exportOrders } from "./exporters.js";
import { createOrder } from "./orders.js";
import { OrderStore } from "./OrderStore.js";
import { products } from "./products.js";

export function createApp(dataFile) {
  const store = new OrderStore(dataFile);

  async function handle(request, url) {
    const route = `${request.method} ${url.pathname}`;

    if (route === "GET /products") return json(200, products);

    if (route === "POST /orders") {
      const order = createOrder(await readJson(request));
      await store.save(order);
      return json(201, toResponse(order));
    }

    const [, orderId] = route.match(/^GET \/orders\/([^/]+)$/) ?? [];
    if (orderId) {
      const order = await store.findById(orderId);
      if (!order) throw new AppError(404, `unknown order: ${orderId}`);
      return json(200, toResponse(order));
    }

    if (route === "GET /export") {
      const body = await exportOrders(await store.findAll(), url.searchParams.get("partner"));
      return { status: 200, type: "text/plain", body };
    }

    throw new AppError(404, "not found");
  }

  return createServer(async (request, response) => {
    const url = new URL(request.url, "http://localhost");
    const { status, type, body } = await handle(request, url).catch(toErrorResponse);
    response.writeHead(status, { "content-type": type });
    response.end(body);
  });
}

async function readJson(request) {
  let text = "";
  for await (const chunk of request) text += chunk;
  try {
    return JSON.parse(text);
  } catch {
    throw new AppError(400, "body must be JSON");
  }
}

function json(status, value) {
  return { status, type: "application/json", body: JSON.stringify(value) };
}

// The coupon is stored and exported, but these responses leave it out.
function toResponse({ id, customer, items, total }) {
  return { id, customer, items: items.map(({ sku, quantity }) => ({ sku, quantity })), total };
}

function toErrorResponse(error) {
  if (error instanceof AppError) return json(error.status, { error: error.message });
  return json(500, { error: "internal error" });
}
