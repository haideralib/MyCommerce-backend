import { Router } from "express";
import {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
} from "../controllers/cart.controller.js";
import { JwtMiddlewareHandler } from "../middlewares/Jwt.middleware.js";

const cartRouter = Router();

// All cart routes require authentication
cartRouter.use(JwtMiddlewareHandler);

// Get user's cart
cartRouter.get("/", getCart);

// Add to cart
cartRouter.post("/add", addToCart);

// Update cart item quantity
cartRouter.put("/update", updateCartItem);

// Remove from cart
cartRouter.delete("/remove", removeFromCart);

// Clear entire cart
cartRouter.delete("/clear", clearCart);

export default cartRouter;
