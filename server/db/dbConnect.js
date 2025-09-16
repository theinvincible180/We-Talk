import mongoose from "mongoose";
import dotenv from 'dotenv';
dotenv.config();

const dbConnect = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("✅ Connected to database");
    } catch (error) {
        console.error("❌ Error connecting to database:", error);
    }
}

export default dbConnect;