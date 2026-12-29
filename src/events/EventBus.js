export class EventBus {
  constructor() {
    this.listeners = new Map();
  }

  on(name, listener) {
    const list = this.listeners.get(name) ?? [];
    list.push(listener);
    this.listeners.set(name, list);
  }

  emit(name, payload) {
    for (const listener of this.listeners.get(name) ?? []) listener(payload);
  }
}
