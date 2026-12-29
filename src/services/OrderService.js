export class OrderService {
  constructor(orderManager) {
    this.orderManager = orderManager;
  }

  async createOrder(order) {
    return this.orderManager.createOrder(order);
  }

  async getOrder(id) {
    return this.orderManager.getOrder(id);
  }

  async listOrders() {
    return this.orderManager.listOrders();
  }
}
