export class OrderMapper {
  toDomain(input) {
    return {
      customer: input.customer,
      items: input.items.map((item) => ({ sku: item.sku, quantity: item.quantity })),
      coupon: input.coupon,
    };
  }

  toResponse(order) {
    return {
      id: order.id,
      customer: order.customer,
      items: order.items.map((item) => ({ sku: item.sku, quantity: item.quantity })),
      total: order.total,
    };
  }

  toEntity(order) {
    return { ...order };
  }

  fromEntity(entity) {
    return { ...entity };
  }
}
