import dotenv from "dotenv";
import app from "./app.js";
import dbConnect from "./DataBase/index.js";
dotenv.config();
const PORT = process.env.PORT || 3000;
const startServer = async () => {
    await dbConnect();
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};
startServer();