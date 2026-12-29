import { createApp } from "./app.js";
import { getConfig } from "./config/index.js";

const config = getConfig();
createApp(config).listen(config.port, () => {
  console.log(`corner-shop on http://localhost:${config.port}`);
});
