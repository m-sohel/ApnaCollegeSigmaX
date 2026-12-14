# Promptshop — a MERN learning project

A working e-commerce MVP for practicing changes with an AI coding assistant. No deliberately broken production code and no prompting-strategy prompts are included in the project.

## What is included

- Responsive product catalog with eight seeded products, category filters, search, and price sorting.
- Shopping bag: add, remove, change quantities (1–10), and persist product IDs/quantities in localStorage.
- Guest checkout, customer validation, and MongoDB order persistence.
- Server-authoritative prices and totals, integer cents, and order-line snapshots.
- Free shipping at $75; otherwise $5. USD is the sample currency. No tax calculation.
- Loading, error, empty-cart, no-results, and order-confirmation states.

This is a local learning MVP. Orders are demonstrations: no money is collected and nothing ships. Inventory, payments, accounts, admin pages, order history, authentication, deployment, rate limiting, and retry-safe checkout are deliberately outside this version. Never enter real customer information. There is no public endpoint for listing orders or customer details. Products are managed through the seed script or MongoDB, not an unsecured admin API. The server listens on localhost.

## Technologies and prerequisites

Use Node.js 22.12 or later (Node 22 recommended), npm, and MongoDB Community Server locally, or your own MongoDB Atlas database. No Docker, TypeScript, Redux, CSS framework, or external payment service.

React is the R in MERN, so it is the one new UI library to learn. Vite runs/builds the React client; Mongoose defines MongoDB models. The only runtime packages are React, React DOM, Express, and Mongoose. Node provides environment-file loading, watch mode, and the test runner.

## Start locally

Open a terminal in this folder (the folder containing this README).

```sh
npm install
cp server/.env.example server/.env
```

Start your MongoDB service. If MongoDB is installed but no service is running, you can instead run this in a separate terminal from the project folder:

```sh
mkdir -p .data
mongod --dbpath .data --bind_ip 127.0.0.1 --port 27017
```

Keep that terminal open. Do not launch another instance if port 27017 already has MongoDB running. The default database is `promptshop`. For Atlas, edit `MONGODB_URI` in `server/.env` with your own connection string and configure your database user/network access. Do not commit `.env`.

Seed products (MongoDB must already be running):

```sh
npm run seed
```

The seed inserts missing sample products by slug; rerunning it does not erase orders or overwrite existing products.

Terminal 1:

```sh
npm run server
```

Terminal 2:

```sh
npm run client
```

Open the local URL printed by Vite, usually http://localhost:5173. Vite proxies `/api` to Express at port 5000, so no CORS package is needed. If you change the server port, update `client/vite.config.js` too.

### Run the built app

```sh
npm run build
npm start
```

Open http://localhost:5000. Express serves the built React files and API together. Stop development servers with Ctrl+C before restarting on the same port.

### Checks

```sh
npm test
npm run build
```

Unit tests use Node's built-in runner and do not require MongoDB. They cover totals, shipping boundaries, quantities, duplicate IDs, and customer validation.

Manual end-to-end check: seed → browse → filter/search/sort → add two products → change quantities → reload and verify the bag → submit fake customer details → see the reference and total. In MongoDB Compass or mongosh, inspect the `promptshop.orders` collection to see the saved order. Verify that an empty bag cannot be submitted and that required checkout fields prevent submission.

## MVC architecture

```text
Browser (React view)
  → fetch('/api/...')
  → Express route
  → controller (request handling and validation)
  → Mongoose model
  → MongoDB
  → JSON response
  → React updates the view
```

```text
promptshop/
├── client/
│   ├── src/
│   │   ├── App.jsx                    # Catalog state, filters, cart, view switching
│   │   ├── components/ProductCard.jsx # Product view
│   │   ├── components/Cart.jsx        # Cart and checkout view
│   │   ├── api.js                     # Fetch helper and money formatting
│   │   ├── main.jsx                   # React entry point
│   │   └── styles.css                 # Plain responsive CSS
│   └── vite.config.js                 # Development API proxy
├── server/
│   ├── models/                       # Product and Order schemas
│   ├── controllers/                  # Product/order request handlers
│   ├── routes/api.js                 # HTTP routes → controllers
│   ├── utils/checkout.js             # Checkout validation and totals
│   ├── tests/checkout.test.js         # Unit tests
│   ├── app.js                        # Express middleware and static files
│   ├── index.js                      # Database connection and server startup
│   ├── seed.js                       # Non-destructive sample products
│   └── .env.example
└── package.json                      # Commands for both workspaces
```

React is the View in this separated MVC arrangement; it is not an Express template engine. Routes are thin; controllers coordinate requests; models define persisted data. Business calculations are small functions in `utils` so they can be tested without the database.

## API

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/products` | Return the complete small catalog |
| POST | `/api/orders` | Validate and save a guest order; returns 201 |

Order request example (replace the product ID with one returned by the catalog):

```json
{
  "customer": { "name": "Demo User", "email": "demo@example.com", "address": "12 Practice Street" },
  "items": [{ "productId": "REPLACE_WITH_REAL_PRODUCT_ID", "quantity": 2 }]
}
```

Order response: `{ "id": "...", "totalCents": 4100, "status": "placed" }` for two $18 notebooks and $5 shipping. Client-provided prices/totals are ignored. Invalid input returns 400 and `{ "message": "..." }`. Unknown API routes return 404; unexpected errors return a generic 500 message. Server logs contain the underlying error.

## React concepts to learn while reading

- Components are JavaScript functions that return JSX (HTML-like markup).
- Props pass values and event handlers to a component.
- `useState` stores UI state; setting it renders the view again.
- `useEffect` loads the catalog and saves the cart outside rendering.
- `map` creates repeated product views; `filter` handles search/categories.
- Controlled inputs take their value from state and update it through `onChange`.

Start with `ProductCard.jsx`, then read `Cart.jsx`, `App.jsx`, the routes, controllers, and models. Product illustrations use emoji and CSS, so there are no image downloads or external asset dependencies.

## Practice task backlog (no strategy prompts)

1. Bug exercise: in a disposable copy, change the server's free-shipping comparison from `>= 7500` to `> 7500`. Reproduce the exactly-$75 mismatch and repair it with a regression test. Restore a clean baseline before other exercises.
2. New function: add a pure `calculateDiscount(subtotalCents, code)` function with validated coupon rules and unit tests; integration is a separate task.
3. Feature improvement: move filtering, sorting, and pagination to the server as the catalog grows.
4. Small UI extension: add a newest-first sort option using `createdAt`.
5. Reliability: prevent duplicate orders when a successful response is lost and a checkout is retried. Disabling a button alone cannot handle this.
6. Refactor: extract cart state into a custom React hook without changing behavior.
7. Accessibility: audit keyboard navigation and focus after view changes.

Keep one exercise per branch or copy. Read the diff, run tests/build, and manually check the changed behavior before accepting a change. Do not ask an assistant to add every extension at once.

## Known limits and troubleshooting

- Cart storage is per browser. Prices come from the latest fetched catalog; checkout re-reads database prices. Deleted products are omitted from the displayed bag.
- Catalog fetching is intentionally unpaginated; the data set is small.
- Checkout has no idempotency key. A network failure after saving could cause a duplicate if retried.
- Shipping is estimated in the client and verified on the server; both implementations must stay consistent when changing the rule.
- Orders do not reserve stock; the sample catalog has no inventory counts.
- Guest order confirmation is held in memory and is not a persistent order-history page.
- Connection refused: start MongoDB and check `.env`. Atlas connection failures may require a network allowlist or correct credentials.
- Empty catalog: run `npm run seed` against the same database as the server.
- Fetch failure: confirm Express is running and the Vite proxy matches its port.
- Blank page on port 5000: run `npm run build`, or use the Vite URL while developing.

Official references: [React](https://react.dev/learn), [Vite setup](https://vite.dev/guide/), [Express error handling](https://expressjs.com/en/guide/error-handling/), [Mongoose](https://mongoosejs.com/docs/guide.html).
