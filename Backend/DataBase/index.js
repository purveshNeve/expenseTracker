import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const dbConnect = async () => {
    try {
        await mongoose.connect(`${process.env.MONGO_URL}/${DB_NAME}`);
        console.log("Database Connected Successfully!!");
    } catch (error) {
        console.error("Error occurred while connecting DB", error);
        process.exit(1);
    }
};

export default dbConnect
