

export class AppError extends Error {
    statusCode: number = 0;

    constructor(msg:string, statusCode:number){
        super(msg);
        this.statusCode = statusCode;
    }
}