import { Router } from 'express';
import { 
    getAllUsers, 
    getUserById, 
    updateUserRole, 
    deleteUser, 
    getAdminStats,
    getDashboardData
} from '../controllers/admin.controller.js';
import { JwtMiddlewareHandler } from '../middlewares/Jwt.middleware.js';
import { adminMiddleware } from '../middlewares/admin.middleware.js';

const adminRouter = Router();

// All admin routes require JWT and admin role
adminRouter.use(JwtMiddlewareHandler);
adminRouter.use(adminMiddleware);

// User management routes
adminRouter.get('/users', getAllUsers);
adminRouter.get('/users/:id', getUserById);
adminRouter.put('/users/:id/role', updateUserRole);
adminRouter.delete('/users/:id', deleteUser);

// Statistics and dashboard
adminRouter.get('/stats', getAdminStats);
adminRouter.get('/dashboard', getDashboardData);

export default adminRouter;
