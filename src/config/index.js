import { defaults } from "./defaults.js";
import { flags } from "./flags.js";
import { ConfigLoader } from "./ConfigLoader.js";

let cached = null;

export function getConfig() {
  if (cached) return cached;
  cached = new ConfigLoader(defaults, flags).load();
  return cached;
}
