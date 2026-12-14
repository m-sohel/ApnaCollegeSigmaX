import mongoose from 'mongoose';
const orderSchema = new mongoose.Schema({
  customer: { name: String, email: String, address: String },
  items: [{ product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' }, name: String, priceCents: Number, quantity: Number }],
  subtotalCents: Number,
  shippingCents: Number,
  totalCents: Number,
  status: { type: String, default: 'placed', enum: ['placed'] }
}, { timestamps: true });
export default mongoose.model('Order', orderSchema);
