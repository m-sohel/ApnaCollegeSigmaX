import mongoose from 'mongoose';
import app from './app.js';
try {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/promptshop', { serverSelectionTimeoutMS: 5000 });
  app.listen(process.env.PORT || 5000, '127.0.0.1', () => console.log(`Promptshop: http://localhost:${process.env.PORT || 5000}`));
} catch (error) {
  console.error('Could not connect to MongoDB. Start MongoDB and check MONGODB_URI.', error.message);
  process.exit(1);
}
