import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connnectDB = async ()=>{
    try{
        await mongoose.connect(process.env.MOGO_URI)
        console.log("Database connected successfully")
    }catch(error){
        console.log("Error connecting to database",)
    }
}

export default connnectDB;