// Old exporter.
export const write = (orders) =>
  orders.map((order) => [order.id, order.customer, order.total].join(";")).join("\n");
