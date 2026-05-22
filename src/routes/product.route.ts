import { Router } from 'express';
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProducts,
  getCategories,
  getBrandsByCategory,
} from '../controllers/product.controller.js';
import { JwtMiddlewareHandler } from '../middlewares/Jwt.middleware.js';
import {adminMiddleware} from '../middlewares/admin.middleware.js';

const productRouter = Router();

// Public routes
productRouter.get('/categories', getCategories);
productRouter.get('/categories/:category/brands', getBrandsByCategory);
productRouter.get('/search', searchProducts);
productRouter.get('/', getAllProducts);
productRouter.get('/:id', getProductById);

// Protected routes (Admin only)
productRouter.post('/', JwtMiddlewareHandler, adminMiddleware, createProduct);
productRouter.put('/:id',  JwtMiddlewareHandler, adminMiddleware, updateProduct);
productRouter.delete('/:id',  JwtMiddlewareHandler, adminMiddleware, deleteProduct);

export default productRouter;
