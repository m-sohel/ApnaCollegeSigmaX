import Product from '../models/Product.js';
import Order from '../models/Order.js';
import { badRequest, calculateTotals, validateCheckout } from '../utils/checkout.js';
export async function createOrder(req, res) {
  const customer = validateCheckout(req.body);
  const products = await Product.find({ _id: { $in: req.body.items.map(item => item.productId) } }).lean();
  const items = req.body.items.map(item => {
    const product = products.find(p => String(p._id) === item.productId.toLowerCase());
    if (!product) throw badRequest('A product is no longer available. Refresh the catalog.');
    // Only database prices are trusted. Order lines preserve a price snapshot.
    return { product: product._id, name: product.name, priceCents: product.priceCents, quantity: item.quantity };
  });
  const order = await Order.create({ customer, items, ...calculateTotals(items) });
  res.status(201).json({ id: order._id, totalCents: order.totalCents, status: order.status });
}
