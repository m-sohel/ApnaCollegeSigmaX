import Product from '../models/Product.js';
export async function listProducts(req, res) {
  // The small MVP returns the catalog; the React view filters it.
  res.json(await Product.find().sort({ createdAt: 1 }).lean());
}
