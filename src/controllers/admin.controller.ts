import asyncHandler from 'express-async-handler';
import type { Request, Response } from "express";
import { User } from '../models/user.model.js';
import { AppError } from '../utils/AppErrorHandler.util.js';
import { HTTP_STATUS } from '../constants/httpStatus.constant.js';
import type { ApiResponse } from '../interfaces/apiResponse.interface.js';
import type { AuthRequest } from '../interfaces/authReq.interface.js';
import { updateUserRoleSchema } from '../schemas/admin.schema.js';

// Get all users
export const getAllUsers = asyncHandler(async (req: AuthRequest, res: Response) => {
    const users = await User.find().select('-password -refreshToken');

    const apiRes: ApiResponse<any> = {
        success: true,
        statusCode: HTTP_STATUS.OK,
        message: "Users fetched successfully",
        data: users
    };

    res.status(HTTP_STATUS.OK).json(apiRes);
});

// Get user by ID
export const getUserById = asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const user = await User.findById(id).select('-password -refreshToken');

    if (!user) {
        throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
    }

    const apiRes: ApiResponse<any> = {
        success: true,
        statusCode: HTTP_STATUS.OK,
        message: "User fetched successfully",
        data: user
    };

    res.status(HTTP_STATUS.OK).json(apiRes);
});

// Update user role
export const updateUserRole = asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    const data = updateUserRoleSchema.parse(req.body);

    const user = await User.findByIdAndUpdate(
        id,
        { role: data.role },
        { new: true }
    ).select('-password -refreshToken');

    if (!user) {
        throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
    }

    const apiRes: ApiResponse<any> = {
        success: true,
        statusCode: HTTP_STATUS.OK,
        message: "User role updated successfully",
        data: user
    };

    res.status(HTTP_STATUS.OK).json(apiRes);
});

// Delete user
export const deleteUser = asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const user = await User.findByIdAndDelete(id);

    if (!user) {
        throw new AppError("User not found", HTTP_STATUS.NOT_FOUND);
    }

    const apiRes: ApiResponse<any> = {
        success: true,
        statusCode: HTTP_STATUS.OK,
        message: "User deleted successfully",
        data: null
    };

    res.status(HTTP_STATUS.OK).json(apiRes);
});

// Get admin statistics
export const getAdminStats = asyncHandler(async (req: AuthRequest, res: Response) => {
    const totalUsers = await User.countDocuments();
    const totalAdmins = await User.countDocuments({ role: "ADMIN" });
    const totalRegularUsers = await User.countDocuments({ role: "USER" });

    const stats = {
        totalUsers,
        totalAdmins,
        totalRegularUsers
    };

    const apiRes: ApiResponse<any> = {
        success: true,
        statusCode: HTTP_STATUS.OK,
        message: "Admin statistics fetched successfully",
        data: stats
    };

    res.status(HTTP_STATUS.OK).json(apiRes);
});

// Get dashboard data
export const getDashboardData = asyncHandler(async (req: AuthRequest, res: Response) => {
    const totalUsers = await User.countDocuments();
    const totalAdmins = await User.countDocuments({ role: "ADMIN" });
    const recentUsers = await User.find()
        .select('-password -refreshToken')
        .sort({ createdAt: -1 })
        .limit(10);

    const dashboardData = {
        totalUsers,
        totalAdmins,
        recentUsers
    };

    const apiRes: ApiResponse<any> = {
        success: true,
        statusCode: HTTP_STATUS.OK,
        message: "Dashboard data fetched successfully",
        data: dashboardData
    };

    res.status(HTTP_STATUS.OK).json(apiRes);
});
