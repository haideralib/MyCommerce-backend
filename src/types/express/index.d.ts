import type { IJwtPayload } from "../../interfaces/JwtResponse.interface.ts";



declare global {
    namespace Express{
        interface Request{
            user?: IJwtPayload
        }
    }
}