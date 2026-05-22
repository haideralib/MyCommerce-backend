import type { Request, Response, NextFunction } from "express";
import { Cart } from "../models/cart.model.js";
import { Product } from "../models/product.model.js";

import {
  addToCartSchema,
  updateCartItemSchema,
  removeFromCartSchema,
} from "../schemas/cart.schema.js";
import { AppError } from "../utils/AppErrorHandler.util.js";

// Get user's cart
export const getCart = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;

    if (!userId) {
      return next(new AppError("Unauthorized: User ID not found",401));
    }

    const cart = await Cart.findOne({ userId }).populate("items.productId");

    if (!cart) {
      return res.status(200).json({
        success: true,
        message: "Cart is empty",
        data: null,
      });
    }

    res.status(200).json({
      success: true,
      message: "Cart retrieved successfully",
      data: cart,
    });
  } catch (error) {
    next(error);
  }
};

// Add to cart
export const addToCart = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;

    if (!userId) {
      return next(new AppError("Unauthorized: User ID not found", 401));
    }

    const { productId, quantity } = addToCartSchema.parse(req.body);

    // Verify product exists and get current price
    const product = await Product.findById(productId);
    if (!product) {
      return next(new AppError("Product not found", 404));
    }

    if (product.stock < quantity) {
      return next(
        new AppError(
          `Insufficient stock. Available: ${product.stock}, Requested: ${quantity}`,
            400
        )
      );
    }

    // Find or create cart
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({ userId, items: [], totalPrice: 0, totalItems: 0 });
    }

    // Check if product already in cart
    const existingItem = cart.items.find(
      (item) => item.productId.toString() === productId
    );

    if (existingItem) {
      // Update quantity
      const newQuantity = existingItem.quantity + quantity;
      if (product.stock < newQuantity) {
        return next(
          new AppError(
            `Insufficient stock. Available: ${product.stock}, Current in cart: ${existingItem.quantity}, Trying to add: ${quantity}`,
            400
          )
        );
      }
      existingItem.quantity = newQuantity;
    } else {
      // Add new item
      cart.items.push({
        productId: new (require("mongoose").Types.ObjectId)(productId),
        quantity,
        price: product.price,
      });
    }

    // Update cart totals
    cart.totalPrice = cart.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    cart.totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);

    await cart.save();

    const populatedCart = await cart.populate("items.productId");

    res.status(201).json({
      success: true,
      message: "Product added to cart",
      data: populatedCart,
    });
  } catch (error) {
    next(error);
  }
};

// Update cart item
export const updateCartItem = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;

    if (!userId) {
      return next(new AppError("Unauthorized: User ID not found", 401));
    }

    const { productId, quantity } = updateCartItemSchema.parse(req.body);

    // Verify product exists
    const product = await Product.findById(productId);
    if (!product) {
      return next(new AppError("Product not found", 404));
    }

    if (product.stock < quantity) {
      return next(
        new AppError(
          `Insufficient stock. Available: ${product.stock}, Requested: ${quantity}`,
          400
        )
      );
    }

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return next(new AppError("Cart not found", 404));
    }

    const cartItem = cart.items.find(
      (item) => item.productId.toString() === productId
    );

    if (!cartItem) {
      return next(new AppError("Product not in cart", 404));
    }

    cartItem.quantity = quantity;

    // Update cart totals
    cart.totalPrice = cart.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    cart.totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);

    await cart.save();

    const populatedCart = await cart.populate("items.productId");

    res.status(200).json({
      success: true,
      message: "Cart item updated",
      data: populatedCart,
    });
  } catch (error) {
    next(error);
  }
};

// Remove from cart
export const removeFromCart = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;

    if (!userId) {
      return next(new AppError("Unauthorized: User ID not found", 401));
    }

    const { productId } = removeFromCartSchema.parse(req.body);

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return next(new AppError("Cart not found", 404));
    }

    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== productId
    );

    // Update cart totals
    cart.totalPrice = cart.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    cart.totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);

    await cart.save();

    const populatedCart = await cart.populate("items.productId");

    res.status(200).json({
      success: true,
      message: "Product removed from cart",
      data: populatedCart,
    });
  } catch (error) {
    next(error);
  }
};

// Clear cart
export const clearCart = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;

    if (!userId) {
      return next(new AppError("Unauthorized: User ID not found", 401));
    }

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      return next(new AppError("Cart not found", 404));
    }

    cart.items = [];
    cart.totalPrice = 0;
    cart.totalItems = 0;

    await cart.save();

    res.status(200).json({
      success: true,
      message: "Cart cleared",
      data: cart,
    });
  } catch (error) {
    next(error);
  }
};
