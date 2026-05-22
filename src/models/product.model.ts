import mongoose from "mongoose";
import type { IProduct } from "../interfaces/product.interface.ts";

const productSchema = new mongoose.Schema<IProduct>(
  {
    name: { type: String, required: true },
    category: { 
      type: String, 
      required: true,
      enum: [
        'Mobiles',
        'Smart Watches',
        'Wireless Earbuds',
        'Air Purifiers',
        'Personal Cares',
        'Mobiles Accessories',
        'Bluetooth Speakers',
        'Power Banks',
        'Tablets',
        'Laptops',
        'TV & Home Appliances',
        'Auto'
      ]
    },
    brand: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    description: { type: String, required: true },
    image: { type: String },
    stock: { type: Number, required: true, min: 0, default: 0 },
    rating: { type: Number, min: 0, max: 5 },
    reviews: [{ type: String }],
    createdBy: { type: String }, // admin user ID
  },
  { timestamps: true }
);

export const Product = mongoose.model<IProduct>("Product", productSchema);
