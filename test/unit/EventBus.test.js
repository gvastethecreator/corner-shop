import test from "node:test";
import assert from "node:assert/strict";
import { EventBus } from "../../src/events/EventBus.js";

test("calls a listener", () => {
  const bus = new EventBus();
  let calls = 0;
  bus.on("a", () => calls++);
  bus.emit("a");
  assert.equal(calls, 1);
});

test("ignores events without listeners", () => {
  assert.doesNotThrow(() => new EventBus().emit("nothing"));
});
