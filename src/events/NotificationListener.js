// The mail provider was removed in 2.1. This listener has nothing to send.
export class NotificationListener {
  constructor(bus) {
    this.bus = bus;
  }

  register() {
    this.bus.on("order.created", () => {});
  }
}
