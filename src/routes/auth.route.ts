import express from 'express';
import { getProfile, login, registerController } from '../controllers/auth.controller.js';
import { JwtMiddlewareHandler } from '../middlewares/Jwt.middleware.js';

const router = express.Router();

router.post("/register", registerController);
router.post("/login", login);
router.get("/profile", JwtMiddlewareHandler, getProfile)

export default router;