import type {Request} from 'express';
import type { IJwtPayload } from './JwtResponse.interface.js';

export interface AuthRequest extends Request {
    user?:IJwtPayload
}