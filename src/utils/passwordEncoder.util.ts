import { compare, hash } from "bcrypt";

const sault = 10;

export const passwordEncode = async ( passowrd:string ) => {
    return await hash(passowrd, sault);    
} 


export const passwordCheck = async (password:string,encodedPassword:string) => {
    return await compare(password, encodedPassword);
}


