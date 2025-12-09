import mongoose from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

const variantSchema = new mongoose.Schema({
  id: { type: String, default: uuidv4 },
  label: String,
  stock: Number,
  price: Number
});

const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  subCategory: String,
  description: String,
  pricing: { mrp: Number, sellingPrice: Number },
  variants: [variantSchema],
  images: [String] // Cloudinary URLs
});

export default mongoose.model('Product', productSchema);
