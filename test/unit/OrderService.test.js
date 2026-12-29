import test, { mock } from "node:test";
import assert from "node:assert/strict";
import { OrderService } from "../../src/services/OrderService.js";

test("createOrder calls the manager", async () => {
  const manager = { createOrder: mock.fn(async () => "order") };
  await new OrderService(manager).createOrder({});
  assert.equal(manager.createOrder.mock.callCount(), 1);
});

test("getOrder calls the manager", async () => {
  const manager = { getOrder: mock.fn(async () => "order") };
  await new OrderService(manager).getOrder("1");
  assert.equal(manager.getOrder.mock.callCount(), 1);
});

test("listOrders calls the manager", async () => {
  const manager = { listOrders: mock.fn(async () => []) };
  await new OrderService(manager).listOrders();
  assert.equal(manager.listOrders.mock.callCount(), 1);
});
