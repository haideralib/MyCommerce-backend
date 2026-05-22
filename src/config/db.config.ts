import mongoose from "mongoose"



export const dbConnect = (url:string)=>{
    mongoose.connect(url)
    .then(()=>console.log("Mongodb connected"))
    .catch((err)=>{
        console.log(`DB error: ${err.message}`);
    })
}