export function badRequest(message) { return Object.assign(new Error(message), { status: 400 }); }
export function validateCheckout(body) {
  if (!body || !Array.isArray(body.items) || body.items.length < 1 || body.items.length > 50) throw badRequest('Your cart must contain 1–50 different products.');
  const seen = new Set();
  for (const item of body.items) {
    if (!item || typeof item.productId !== 'string' || !/^[a-f0-9]{24}$/i.test(item.productId)) throw badRequest('Invalid product ID.');
    if (!Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 10) throw badRequest('Quantity must be a whole number from 1 to 10.');
    if (seen.has(item.productId.toLowerCase())) throw badRequest('Duplicate products are not allowed.');
    seen.add(item.productId.toLowerCase());
  }
  const customer = {};
  for (const [key, max] of [['name', 80], ['email', 160], ['address', 500]]) {
    const value = body.customer?.[key];
    if (typeof value !== 'string' || !value.trim() || value.trim().length > max) throw badRequest(`Please provide a valid ${key} (maximum ${max} characters).`);
    customer[key] = value.trim();
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) throw badRequest('Please provide a valid email.');
  return customer;
}
export function calculateTotals(items) {
  const subtotalCents = items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);
  const shippingCents = subtotalCents === 0 || subtotalCents >= 7500 ? 0 : 500;
  return { subtotalCents, shippingCents, totalCents: subtotalCents + shippingCents };
}
