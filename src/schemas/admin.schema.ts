import { z } from 'zod';

export const updateUserRoleSchema = z.object({
    role: z.enum(["ADMIN", "USER"], {
        errorMap: () => ({ message: "Role must be either ADMIN or USER" })
    })
});

export type UpdateUserRoleRequest = z.infer<typeof updateUserRoleSchema>;
