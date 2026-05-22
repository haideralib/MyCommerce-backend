export interface IAdmin {
    userId: string;
    permissions: string[];
    status: "ACTIVE" | "INACTIVE";
    createdAt: Date;
    updatedAt: Date;
}
