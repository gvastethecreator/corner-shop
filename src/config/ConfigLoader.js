export class ConfigLoader {
  constructor(defaults, flags) {
    this.defaults = defaults;
    this.flags = flags;
  }

  load() {
    return {
      ...this.defaults,
      ...this.fromEnvironment(),
      flags: { ...this.flags },
    };
  }

  fromEnvironment() {
    const values = {};
    if (process.env.SHOP_PORT) values.port = Number(process.env.SHOP_PORT);
    if (process.env.SHOP_DATA) values.dataFile = process.env.SHOP_DATA;
    return values;
  }
}
