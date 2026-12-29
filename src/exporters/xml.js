// Asked for by a partner in 2019. The deal never closed.
export const write = (orders) =>
  `<orders>${orders.map((order) => `<order id="${order.id}"/>`).join("")}</orders>`;
