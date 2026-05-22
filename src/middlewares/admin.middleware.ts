import type { Response, NextFunction, Request } from "express";
import { AppError } from "../utils/AppErrorHandler.util.js";
import { HTTP_STATUS } from "../constants/httpStatus.constant.js";
import type { IJwtPayload } from "../interfaces/JwtResponse.interface.js";

export const adminMiddleware = (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = req.user as IJwtPayload;

        if (!user) {
            throw new AppError("User not authenticated", HTTP_STATUS.UNAUTHORIZED);
        }

        if (user.role !== "ADMIN") {
            throw new AppError("Access denied. Admin privileges required", HTTP_STATUS.FORBIDDEN);
        }

        next();
    } catch (error) {
        if (error instanceof AppError) {
            throw error;
        }
        throw new AppError("Admin authorization failed", HTTP_STATUS.FORBIDDEN);
    }
};
