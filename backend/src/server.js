import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./libs/db.js";
import authRoutes from "./routes/authRoutes.js";
import userRoute from "./routes/userRoute.js";
import cookiesParser from "cookie-parser";
import { protectedRoute } from "./middleware/authMiddleware.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;
//middlewares
app.use(express.json());
app.use(cookiesParser());
// public route
app.use("/api/auth", authRoutes);
// private routes
app.use(protectedRoute);
app.use("/api/users", userRoute);
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server start ${PORT}`);
  });
});
