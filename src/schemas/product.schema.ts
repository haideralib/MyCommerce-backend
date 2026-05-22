import z from "zod";

const categoryEnum = z.enum([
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
]);

export const createProductSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  category: categoryEnum,
  brand: z.string().min(1, "Brand is required"),
  price: z.number().min(0, "Price must be non-negative"),
  description: z.string().min(1, "Description is required"),
  image: z.string().optional(),
  stock: z.number().min(0, "Stock must be non-negative").int(),
  rating: z.number().min(0).max(5).optional(),
});

export const updateProductSchema = createProductSchema.partial();
