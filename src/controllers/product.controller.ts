import asyncHandler from 'express-async-handler';
import type { Request, Response } from "express";
import { createProductSchema, updateProductSchema } from '../schemas/product.schema.js';
import { Product } from '../models/product.model.js';
import type { ApiResponse } from '../interfaces/apiResponse.interface.js';
import { AppError } from '../utils/AppErrorHandler.util.js';
import { HTTP_STATUS } from '../constants/httpStatus.constant.js';
import type { AuthRequest } from '../interfaces/authReq.interface.js';
import type { IProduct } from '../interfaces/product.interface.js';

// Create Product
export const createProduct = asyncHandler(async (req: AuthRequest, res: Response) => {
  const data = createProductSchema.parse(req.body);

  const product = new Product({
    ...data,
    createdBy: req.user?.id,
  });

  await product.save();

  const apiRes: ApiResponse<IProduct> = {
    success: true,
    statusCode: 201,
    message: "Product created successfully",
    data: product,
  };

  res.status(201).json(apiRes);
});

// Get All Products
export const getAllProducts = asyncHandler(async (req: Request, res: Response) => {
  const { category, brand, page = 1, limit = 10 } = req.query;

  const filter: any = {};
  
  if (category) {
    filter.category = category;
  }
  
  if (brand) {
    filter.brand = brand;
  }

  const pageNum = parseInt(page as string) || 1;
  const limitNum = parseInt(limit as string) || 10;
  const skip = (pageNum - 1) * limitNum;

  const products = await Product.find(filter)
    .skip(skip)
    .limit(limitNum)
    .sort({ createdAt: -1 });

  const total = await Product.countDocuments(filter);

  const apiRes: ApiResponse<IProduct[]> = {
    success: true,
    statusCode: 200,
    message: "Products fetched successfully",
    data: products,
    meta: {
      total,
      page: pageNum,
      limit: limitNum,
      pages: Math.ceil(total / limitNum),
    },
  };

  res.status(200).json(apiRes);
});

// Get Product by ID
export const getProductById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;

  const product = await Product.findById(id);

  if (!product) {
    throw new AppError("Product not found", HTTP_STATUS.NOT_FOUND);
  }

  const apiRes: ApiResponse<IProduct> = {
    success: true,
    statusCode: 200,
    message: "Product fetched successfully",
    data: product,
  };

  res.status(200).json(apiRes);
});

// Update Product
export const updateProduct = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const data = updateProductSchema.parse(req.body);

  const product = await Product.findById(id);

  if (!product) {
    throw new AppError("Product not found", HTTP_STATUS.NOT_FOUND);
  }

  // Optional: Check if user is admin or creator
  if (product.createdBy && product.createdBy !== req.user?.id) {
    throw new AppError("Unauthorized to update this product", HTTP_STATUS.FORBIDDEN);
  }

  const updatedProduct = await Product.findByIdAndUpdate(id, data, { new: true });

  const apiRes: ApiResponse<IProduct> = {
    success: true,
    statusCode: 200,
    message: "Product updated successfully",
    data: updatedProduct as IProduct,
  };

  res.status(200).json(apiRes);
});

// Delete Product
export const deleteProduct = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  const product = await Product.findById(id);

  if (!product) {
    throw new AppError("Product not found", HTTP_STATUS.NOT_FOUND);
  }

  // Optional: Check if user is admin or creator
  if (product.createdBy && product.createdBy !== req.user?.id) {
    throw new AppError("Unauthorized to delete this product", HTTP_STATUS.FORBIDDEN);
  }

  await Product.findByIdAndDelete(id);

  const apiRes: ApiResponse<any> = {
    success: true,
    statusCode: 200,
    message: "Product deleted successfully",
  };

  res.status(200).json(apiRes);
});

// Search Products
export const searchProducts = asyncHandler(async (req: Request, res: Response) => {
  const { query } = req.query;

  if (!query) {
    throw new AppError("Search query is required", HTTP_STATUS.BAD_REQUEST);
  }

  const products = await Product.find({
    $or: [
      { name: { $regex: query, $options: 'i' } },
      { description: { $regex: query, $options: 'i' } },
      { brand: { $regex: query, $options: 'i' } },
    ],
  });

  const apiRes: ApiResponse<IProduct[]> = {
    success: true,
    statusCode: 200,
    message: "Products searched successfully",
    data: products,
  };

  res.status(200).json(apiRes);
});

// Get Categories
export const getCategories = asyncHandler(async (req: Request, res: Response) => {
  const categories = [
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
    'Auto',
  ];

  const apiRes: ApiResponse<string[]> = {
    success: true,
    statusCode: 200,
    message: "Categories fetched successfully",
    data: categories,
  };

  res.status(200).json(apiRes);
});

// Get Brands by Category
export const getBrandsByCategory = asyncHandler(async (req: Request, res: Response) => {
  const { category } = req.params;

  const brandsMap: Record<string, string[]> = {
    'Mobiles': ['Apple', 'Samsung', 'Xiaomi', 'OnePlus', 'Google Pixel', 'Motorola', 'Nothing', 'Realme'],
    'Smart Watches': ['Apple Watch', 'Samsung Galaxy Watch', 'Fitbit', 'Garmin', 'Fossil', 'Amazfit'],
    'Wireless Earbuds': ['Apple AirPods', 'Samsung Galaxy Buds', 'Sony', 'Bose', 'Jabra', 'Boat', 'Realme Buds'],
    'Air Purifiers': ['Dyson', 'Philips', 'Coway', 'Sharp', 'Levoit', 'IQAir'],
    'Personal Cares': ['Philips', 'Braun', 'Panasonic', 'Oral-B', 'Remington', 'Beurer'],
    'Mobiles Accessories': ['Spigen', 'OtterBox', 'Anker', 'Belkin', 'Mophie', 'Tech21'],
    'Bluetooth Speakers': ['Bose', 'JBL', 'Sony', 'Beats', 'Anker', 'Marshall'],
    'Power Banks': ['Anker', 'Xiaomi', 'Samsung', 'Belkin', 'Mophie', 'Baseus'],
    'Tablets': ['Apple iPad', 'Samsung Galaxy Tab', 'Lenovo', 'Huawei', 'OnePlus Tab'],
    'Laptops': ['Apple MacBook', 'Dell', 'HP', 'Lenovo', 'ASUS', 'Acer', 'Razer'],
    'TV & Home Appliances': ['Samsung', 'LG', 'Sony', 'Panasonic', 'Godrej', 'Lloyd', 'Whirlpool'],
    'Auto': ['Bosch', 'Thule', 'Garmin', 'Pioneer', 'Alpine', 'JBL Auto'],
  };

  const brands = brandsMap[category as string];

  if (!brands) {
    throw new AppError("Category not found", HTTP_STATUS.NOT_FOUND);
  }

  const apiRes: ApiResponse<string[]> = {
    success: true,
    statusCode: 200,
    message: "Brands fetched successfully",
    data: brands,
  };

  res.status(200).json(apiRes);
});
