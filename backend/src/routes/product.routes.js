import express from "express";
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";
import upload from "../middlewares/upload.middleware.js";
import  authMiddleware  from "../middlewares/auth.middleware.js";
import { roleMiddleware } from "../middlewares/role.middleware.js";
import { productValidation } from "../validations/product.validation.js";

const router = express.Router();

// CREATE PRODUCT (Admin Only)
router.post("/",authMiddleware,roleMiddleware("admin"),upload.single("image"),productValidation
,createProduct);

// GET ALL PRODUCTS (Public)
router.get("/", getAllProducts);

// GET SINGLE PRODUCT (Public)
router.get("/:id", getProductById);

// UPDATE PRODUCT (Admin Only)
router.put("/:id",authMiddleware,roleMiddleware("admin"),upload.single("image"),updateProduct);

// DELETE PRODUCT (Admin Only)
router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteProduct);

export default router;
