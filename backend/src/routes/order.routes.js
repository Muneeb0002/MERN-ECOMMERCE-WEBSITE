import express from "express";
import { placeOrder, getMyOrders } from "../controllers/order.controller.js";
import authMiddleware  from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", authMiddleware, placeOrder);
router.get("/my-orders", authMiddleware, getMyOrders);

export default router;
