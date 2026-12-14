import mongoose from 'mongoose';
import Product from './models/Product.js';
const products = [
  ['daily-notebook', 'The daily notebook', 'A dotted notebook for big ideas, small plans, and everything between.', 'Desk', 1800, '📓', '#e6eadb'],
  ['ceramic-mug', 'Slow morning mug', 'A generous ceramic mug for your first coffee and your next good idea.', 'Home', 2400, '☕', '#f4e2d4'],
  ['canvas-tote', 'Everywhere tote', 'A simple canvas carryall with room for the everyday essentials.', 'Carry', 3200, '👜', '#e7dfec'],
  ['desk-lamp', 'Little desk lamp', 'A compact companion that brings a warm glow to your workspace.', 'Desk', 5900, '💡', '#f4edc9'],
  ['water-bottle', 'On-the-go bottle', 'A reusable bottle for workdays, long walks, and fresh starts.', 'Carry', 2800, '🧴', '#dce9ed'],
  ['plant-pot', 'A little greenery', 'A sculptural planter with a saucer. Plant a little joy on your desk.', 'Home', 2200, '🪴', '#e0e9df'],
  ['pen-set', 'Make your mark', 'Three smooth-writing pens for notes worth keeping.', 'Desk', 1200, '🖊️', '#e1e4ee'],
  ['soft-throw', 'Sunday throw', 'An easygoing soft throw for quiet evenings and slow weekends.', 'Home', 4800, '🧶', '#f0dedb']
].map(([slug, name, description, category, priceCents, emoji, color]) => ({ slug, name, description, category, priceCents, emoji, color }));
try {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/promptshop');
  for (const product of products) await Product.updateOne({ slug: product.slug }, { $setOnInsert: product }, { upsert: true });
  console.log('Seed complete: 8 sample products available. Existing products and orders were preserved.');
} finally { await mongoose.disconnect(); }
