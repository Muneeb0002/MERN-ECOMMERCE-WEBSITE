import express from "express";
import dotenv from "dotenv";
import connectDB from "../src/config/db.js";
import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";
import orderRoutes from "./routes/order.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import cors from 'cors';

dotenv.config();

const app = express();




// 1. CORS Options define karein

// 1. Pehle CORS options define karein

// 1. CORS setup (app.options wali line delete kar dena agar error de rahi hai)
app.use(cors({
  origin: "http://localhost:3000", // Apna frontend URL check karlo (3000 ya 5173)
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// 2. Agar OPTIONS ka error aa raha hai, toh isay aise likho (Ya phir delete kardo):
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "http://localhost:3000");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
  if (req.method === 'OPTIONS') {
      res.header('Access-Control-Allow-Methods', 'PUT, POST, PATCH, DELETE, GET');
      return res.status(200).json({});
  }
  next();
});

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json()); // JSON body parse



// Routes
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/users", authRoutes);

// Routes Placeholder
app.get("/", (req, res) => {
  res.send("API is running...");
});

export default app;
