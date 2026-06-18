import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import userRoutes from "./Routes/user.routes.js";
import authRoutes from "./Routes/auth.routes.js";

const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static("public"));
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

app.use((err, req, res, next) => {
  console.error('Unhandled backend error:', err)
  console.error('Unhandled backend error stack:', err?.stack)
  res.status(500).json({ success: false, message: err?.message || 'Internal Server Error' })
})

export default app;