import asyncHandler from 'express-async-handler';
import type { Request, Response } from "express";
import { loginSchema, registerSchema } from '../schemas/auth.schema.js';
import { User } from '../models/user.model.js';
import { passwordCheck, passwordEncode } from '../utils/passwordEncoder.util.js';
import type { ApiResponse } from '../interfaces/apiResponse.interface.js';
import { AppError } from '../utils/AppErrorHandler.util.js';
import { HTTP_STATUS } from '../constants/httpStatus.constant.js';
import { generateAccessToken, generateRefreshToken } from '../utils/jwtHandler.util.js';
import { success } from 'zod';
import type { ILoginRes } from '../interfaces/loginRes.interface.js';
import type { IJwtPayload } from '../interfaces/JwtResponse.interface.js';
import type { AuthRequest } from '../interfaces/authReq.interface.js';


export const registerController = asyncHandler(async ( req: Request, res:Response ) => {
    const data = registerSchema.parse(req.body);

    const hashedPassword = await passwordEncode(data.password);
    
    const user = new User({
        name: data.name,
        email: data.email,
        password: hashedPassword,
        role:"USER"
    });
    await user.save();


    const apiRes:ApiResponse<any> = {
        success:true,
        statusCode:201,
        message:"User registered successfully",
    } 

    res.status(201).json(apiRes)
});

export const login = asyncHandler(async (req:Request, res:Response)=>{
    const data = loginSchema.parse(req.body);

    const user = await User.findOne({email:data.email});
    if(!user){
        throw new AppError("Email not found", HTTP_STATUS.UNAUTHORIZED)
    }

    const result = await passwordCheck(data.password, user.password!);
    if(result == false){
        throw new AppError("Invalid password, please try again", HTTP_STATUS.UNAUTHORIZED);
    }

    const payload:IJwtPayload = {
        name:user.name,
        email: user.email,
        role: user.role
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);
    
    user.refreshToken = refreshToken;
    User.findByIdAndUpdate(user._id, user);

    const apiRes:ApiResponse<any> = {
        success:true,
        statusCode:HTTP_STATUS.OK,
        message:"User Login successful",
        data:{token:accessToken}
    }

    res.status(HTTP_STATUS.OK).json(apiRes);

});


export const getProfile = asyncHandler(async (req:Request, res:Response) => {
    const user =  req.user;
    
    if(!user)  {
        throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
    }


    const apiRes:ApiResponse<IJwtPayload> = {
        success:true,
        message:"Profile fetched successfully",
        statusCode:HTTP_STATUS.OK,
        data:user
        
    } 
    res.status(HTTP_STATUS.OK).json(
        apiRes        
    )
});