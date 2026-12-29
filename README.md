# corner-shop

Small order API. Node 22, no dependencies.

    npm start

| Route | What it does |
| --- | --- |
| `GET /products` | Lists the products |
| `POST /orders` | Creates an order: `{ "customer": "ana", "items": [{ "sku": "tea", "quantity": 2 }], "coupon": "TEN" }` |
| `GET /orders/:id` | Reads one order |
| `GET /export?partner=name` | Exports every order in the format set for that partner in `config/partners.json` |

Orders are kept in the file set in `SHOP_DATA`. The HTTP routes and that file are the only supported interfaces.
