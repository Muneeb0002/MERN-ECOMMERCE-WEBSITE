import express from "express";
import { registerUser, loginUser } from "../controllers/auth.controller.js";
import { registerValidation, loginValidation } from "../validations/auth.validation.js";
import { getAllUsers,getUserByEmail } from "../controllers/user.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import { roleMiddleware } from "../middlewares/role.middleware.js";
const router = express.Router();

// Register route
router.post("/register", registerValidation, registerUser);

// Login route
router.post("/login", loginValidation, loginUser);

router.get("/", authMiddleware, roleMiddleware("admin"), getAllUsers);

router.get("/search/:email", authMiddleware, roleMiddleware("admin"), getUserByEmail);

export default router;
