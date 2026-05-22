import type {Request, Response} from 'express';
import type { AppError } from '../utils/AppErrorHandler.util.js';
import type { ApiError } from '../interfaces/apiResponse.interface.js';

export const globalErrorHandler = (err:AppError, req:Request, res:Response, next:Function) => {
    const statusCode = err.statusCode || 500;

    const errorResponse:ApiError = {
        success:false,
        statusCode:statusCode,
        message:err.message || "Internal Server error",
    } 

    res.status(statusCode)
    .json(errorResponse)

}