import { createApp } from "./app.js";

const port = Number(process.env.SHOP_PORT || 4000);
const dataFile = process.env.SHOP_DATA || "data/orders.json";

createApp(dataFile).listen(port, () => {
  console.log(`corner-shop on http://localhost:${port}`);
});
