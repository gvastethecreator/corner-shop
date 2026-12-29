export class OrderBuilder {
  constructor() {
    this.order = { customer: "ana", items: [{ sku: "tea", quantity: 1 }] };
  }

  withCustomer(customer) {
    this.order.customer = customer;
    return this;
  }

  withItems(items) {
    this.order.items = items;
    return this;
  }

  withCoupon(coupon) {
    this.order.coupon = coupon;
    return this;
  }

  build() {
    return this.order;
  }
}
