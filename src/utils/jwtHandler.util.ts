import jwt from 'jsonwebtoken';
import type { IJwtPayload } from '../interfaces/JwtResponse.interface.js';

const ACCESS_KEY:string = "THIS IS ACCESS KEY";
const ACCESS_KEY_DURATION = "15m"

const Refresh_KEY:string = "THIS IS ACCESS KEY";
const REFRESH_KEY_DURATION = "7d"

export const generateAccessToken = (jwtPayload:IJwtPayload) => { 
   return jwt.sign(
        jwtPayload,
        ACCESS_KEY,
        {
            expiresIn:ACCESS_KEY_DURATION
        }
    );
}

export const generateRefreshToken = (jwtPayload:IJwtPayload) => { 
   return jwt.sign(
        jwtPayload,
        Refresh_KEY,
        {
            expiresIn:REFRESH_KEY_DURATION
        }
    );
}

export const validateAccessToken = (token:string) => {
    return jwt.verify(token, ACCESS_KEY);
}

export const validateRefresToken = (token:string) => {
    return jwt.verify(token, Refresh_KEY);
}
