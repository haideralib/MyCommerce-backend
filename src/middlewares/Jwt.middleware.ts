import type { Response, NextFunction } from "express";
import { AppError } from "../utils/AppErrorHandler.util.js";
import { validateAccessToken } from "../utils/jwtHandler.util.js";
import { HTTP_STATUS } from "../constants/httpStatus.constant.js";
import type { IJwtPayload } from "../interfaces/JwtResponse.interface.js";
import type {Request} from 'express';

export const JwtMiddlewareHandler = (req:Request, res:Response, next:NextFunction)=>{
    const authHeader = req.headers.authorization;

    if(!authHeader || !authHeader.startsWith("Bearer ")){
        throw new AppError("No token provided, or invalid token", HTTP_STATUS.UNAUTHORIZED);
    }

    const token = authHeader.split(" ")[1]

    try {
        
        const decoded = validateAccessToken(token!) as IJwtPayload;
        req.user = decoded;
        next();

    } catch(e){
        throw new AppError("Invalid token", HTTP_STATUS.UNAUTHORIZED);
    }
    
}