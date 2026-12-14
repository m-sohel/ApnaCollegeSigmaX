# Code used in Lecture

## Quick Summary

PromptShop ek MERN practice app hai. Starter mein catalog, search/filter/sort, localStorage bag aur MongoDB guest checkout hai.

## Detailed Notes (with analogies)

- **Client:** `App.jsx` products load karta hai, category/search filter aur Featured/price sorting sambhalta hai. `ProductCard.jsx` product dikhata hai, `Cart.jsx` quantity aur checkout UI sambhalta hai. `api.js` network helper aur money formatting deta hai.
- **Server:** Express `GET /api/products` aur `POST /api/orders` handle karta hai. Route se controller, phir Mongoose model aur MongoDB tak flow jaata hai. Order place hone par `201` milta hai.
- **Checkout:** server quantity/ID/customer validate karta hai aur database prices se total calculate karta hai. Cents use hote hain. `$75` ya zyada par shipping free, eligible threshold ke neeche non-empty cart par `$5`.
- **Practice source:** ZIP aur unpacked folder ki 25 files byte-for-byte match karti hain. Source project ke four checkout tests pass hue. Wishlist demo ka behavior [Part 1](29_applying_strategies_on_code_part_1.md) mein hai.

Ise receipt samjho. Har product ka price × quantity add karke subtotal banta hai, phir shipping add hoti hai.

### Starter ka full request walkthrough

1. React catalog load karte waqt request helper ko `/products` deta hai. Helper `/api` prefix lagata hai aur JSON response read karta hai. Express router par `GET /products` listProducts handler ko call karta hai.
2. `App.jsx` selected category aur trimmed case-insensitive name/description query se catalog filter karta hai. Matching list par Featured, low-price-first ya high-price-first sort apply hota hai.
3. Bag mein product ID aur quantity localStorage key `promptshop-cart` mein persist hote hain. Reload par valid 24-character hex IDs aur whole quantities 1–10 rakhne wali entries read hoti hain. Add quantity maximum 10 tak badhata hai. Quantity zero remove action ka value hai.
4. Cart UI quantity edits delegate karta hai. Guest checkout form customer name, email aur address leta hai. Submit body mein customer plus product IDs aur quantities jaati hain. Busy state dubara submit ya editing ko limit karta hai.
5. Server validates 1–50 distinct products, shape of IDs, integer quantity 1–10, no duplicate IDs and valid customer fields. Customer limits name 80, email 160 aur address 500 characters hain. Values trim hoti hain.
6. Order controller products DB se re-read karta hai. Unavailable product mile toh refresh message ke saath request reject karke user ko updated catalog dekhne ko kehta hai. Item snapshot mein product ID, name, trusted price aur quantity store hote hain.
7. Server line totals, shipping aur final total independently calculate karta hai. MongoDB order save hone par HTTP 201 response mein ID, totalCents aur status milte hain.
8. React confirmation view order reference aur total dikhati hai aur bag clear karti hai. Order demo hai. Project README test aur build commands aur local run flow deta hai.

### Read the original code in this order

[React catalog and cart state](../docs/promptshop-code-conversational-ai-lecture/client/src/App.jsx) · [Cart UI and checkout](../docs/promptshop-code-conversational-ai-lecture/client/src/components/Cart.jsx) · [Fetch helper and currency formatter](../docs/promptshop-code-conversational-ai-lecture/client/src/api.js) · [Express routes](../docs/promptshop-code-conversational-ai-lecture/server/routes/api.js) · [Order controller](../docs/promptshop-code-conversational-ai-lecture/server/controllers/orderController.js) · [Order model](../docs/promptshop-code-conversational-ai-lecture/server/models/Order.js)

### Run/read map from the starter README

Install workspace dependencies, set sample server environment and run MongoDB. Seed the eight sample products. In development, start Express and the Vite client in separate terminals. Vite proxies `/api` to local Express. Build mode assembles client assets for Express to serve. `npm test` runs Node checkout tests without MongoDB. Manual walkthrough: browse, filter/sort, add items, edit quantities, reload, enter demo customer information and confirm order reference and total.


### Real-life example — Ordering two notebooks in the supplied starter

Guest selects two notebooks at $18 each. Follow the actual starter request across React, Express and MongoDB.

1. Add product stores ID and quantity in local cart state. Client can display 3600 cents subtotal and 500 cents shipping estimate.
2. Click Place demo order submits customer object and product ID + quantity pairs. Client-side displayed price does not become source of truth.
3. Express validates body. Controller finds DB products and builds order line snapshots with actual prices.
4. Server computes 1800 × 2 = 3600, shipping 500 because below 7500 and subtotal positive, final 4100.
5. Backend saves order, then sends 201 with ID, totalCents and status. React show confirmation, then clears bag on success.
6. If server finds different catalog price, persisted order totals reflect DB values. Client/server estimates and persisted totals should be checked against actual request path.

Exercise ₹499 and code $75 are independently verified rules. Future edits need client estimate and server counts kept consistent.

### Markdown diagram

```mermaid
flowchart TD
  N0["React catalog and bag"] --> N1["POST API orders"] --> N2["Validate customer and quantity"] --> N3["Lookup DB prices"] --> N4["Save snapshots and totals"] --> N5["201 and confirmation"]
```

Plain-text flow: React catalog and bag → POST API orders → Validate customer and quantity → Lookup DB prices → Save snapshots and totals → 201 and confirmation.

## Code/Formula Breakdown

Starter `server/utils/checkout.js` se `calculateTotals`, Hinglish comments ke saath.

```js
export function calculateTotals(items) { // Checkout items lo aur totals nikaalo.
  const subtotalCents = items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0); // Har item ka price times quantity running sum mein jodo.
  const shippingCents = subtotalCents === 0 || subtotalCents >= 7500 ? 0 : 500; // Empty cart ya $75 se upar/equal par zero shipping rakho, baaki par $5.
  return { subtotalCents, shippingCents, totalCents: subtotalCents + shippingCents }; // Subtotal, shipping aur final total return karo.
} // Function yahan khatam hota hai.
```

`2499 × 3 = 7497` cents par `500` cents shipping se `7997` cents total. `2500 × 3 = 7500` cents par shipping zero. Empty items array par total zero. Tests customer trimming, invalid quantities, empty cart, invalid IDs, duplicates aur invalid customer data bhi check karte hain.

Project README local setup, seed, dev servers, build aur manual check cover karta hai. Full source files ZIP aur unpacked folder mein hain.

### API wiring ki exact source lines

```js
router.get('/products', listProducts); // Catalog ka GET request products controller ko bhejo.
router.post('/orders', createOrder); // Guest checkout ka POST request order controller ko bhejo.
```

Router app ke `/api` prefix ke under mounted hai. Isliye full paths `GET /api/products` aur `POST /api/orders` hain.

### Order saving ka key source excerpt

```js
const order = await Order.create({ customer, items, ...calculateTotals(items) }); // Customer, order-line snapshots aur server totals DB mein save karo.
res.status(201).json({ id: order._id, totalCents: order.totalCents, status: order.status }); // New order ka ID, total aur status response mein return karo.
```

README example: two $18 notebooks = subtotal $36. Shipping $5, total $41, yani `4100` cents. Exact $75 subtotal par shipping zero hai. Empty item list utility test mein zero total deti hai, jabki checkout request validation empty cart reject karti hai. Client totals estimate hain. Persisted order server calculation use karta hai.


## Key Takeaways

- API request se database aur UI response tak code trace karo.
- Actual project mein cents aur inclusive threshold yaad rakho. Lecture PDF practice rupees mein hai.

**Course sources** [Screenshot 005](../005.png) · [PromptShop ZIP](../docs/promptshop.zip) · [README.md](../docs/promptshop-code-conversational-ai-lecture/README.md) · [client/src/App.jsx](../docs/promptshop-code-conversational-ai-lecture/client/src/App.jsx) · [client/src/components/Cart.jsx](../docs/promptshop-code-conversational-ai-lecture/client/src/components/Cart.jsx) · [client/src/components/ProductCard.jsx](../docs/promptshop-code-conversational-ai-lecture/client/src/components/ProductCard.jsx) · [server/utils/checkout.js](../docs/promptshop-code-conversational-ai-lecture/server/utils/checkout.js) · [server/tests/checkout.test.js](../docs/promptshop-code-conversational-ai-lecture/server/tests/checkout.test.js)
