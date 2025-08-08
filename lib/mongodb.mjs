// lib/mongodb.js
import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;
console.info('MONGODB_URI:', MONGODB_URI);

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable');
}

let cached = global.mongoose || { conn: null, promise: null };
console.info('Cached mongoose:', cached);
console.info('Cached connection:', cached.conn);
console.info('Cached promise:', cached.promise);

async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    });
  }

  console.info(cached.promise);

  cached.conn = await cached.promise;
  return cached.conn;
}
console.info('Connected to MongoDB:', cached.conn);

export default connectDB;
