export type ProductCategory = 
  | 'Mobiles'
  | 'Smart Watches'
  | 'Wireless Earbuds'
  | 'Air Purifiers'
  | 'Personal Cares'
  | 'Mobiles Accessories'
  | 'Bluetooth Speakers'
  | 'Power Banks'
  | 'Tablets'
  | 'Laptops'
  | 'TV & Home Appliances'
  | 'Auto';

export interface IProduct {
  name: string;
  category: ProductCategory;
  brand: string;
  price: number;
  description: string;
  image?: string;
  stock: number;
  rating?: number;
  reviews?: string[];
  createdBy?: string; // admin user ID
  createdAt?: Date;
  updatedAt?: Date;
}
