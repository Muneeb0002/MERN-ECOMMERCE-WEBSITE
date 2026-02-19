import express from "express";
import {getAllOrders,updateOrderStatus,} from "../controllers/admin.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";

const router = express.Router();

// Admin only routes
router.get("/orders", authMiddleware, authorizeRoles("admin"), getAllOrders);
router.put("/orders/:id",authMiddleware,authorizeRoles("admin"),updateOrderStatus);

export default router;
