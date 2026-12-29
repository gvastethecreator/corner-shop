// Orders used { client, lines } before 2.0. No route accepts them any more.
export function fromV1(order) {
  return {
    customer: order.client,
    items: order.lines.map((line) => ({ sku: line.code, quantity: line.qty })),
  };
}

export function toV1(order) {
  return {
    client: order.customer,
    lines: order.items.map((item) => ({ code: item.sku, qty: item.quantity })),
  };
}
