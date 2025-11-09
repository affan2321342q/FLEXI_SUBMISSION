// server.js
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import courseRoutes from "./routes/courseRoutes.js"; // ✅ course routes
import progressRoutes from "./routes/progressRoutes.js"; // ✅ progress routes
import authRoutes from "./routes/authRoutes.js"; // ✅ auth routes

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// MongoDB connection and server start
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 })
  .then(() => {
    console.log("✅ MongoDB connected successfully");

    // ✅ Use the route for courses
    app.use("/api/courses", courseRoutes);
    app.use("/api/progress", progressRoutes);
    app.use("/api/auth", authRoutes);

    // Root test route
    app.get("/", (req, res) => {
      res.send("E-learning backend is running 🚀");
    });

    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));
