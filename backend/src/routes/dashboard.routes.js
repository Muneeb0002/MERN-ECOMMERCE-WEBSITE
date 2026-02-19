import express from "express";
import dashboardOverview  from "../controllers/dashboard.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";

const router = express.Router();

// Admin only
router.get("/overview",authMiddleware,authorizeRoles("admin"),dashboardOverview);

export default router;
