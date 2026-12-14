import mongoose from 'mongoose';
const productSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, enum: ['Desk', 'Carry', 'Home'], required: true },
  priceCents: { type: Number, required: true, min: 0, validate: Number.isSafeInteger },
  emoji: String,
  color: String
}, { timestamps: true });
export default mongoose.model('Product', productSchema);
