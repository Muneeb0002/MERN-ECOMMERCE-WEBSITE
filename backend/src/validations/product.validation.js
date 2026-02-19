import { body } from "express-validator";

export const productValidation = [
  body("title", "Title is required").notEmpty(),
  body("price", "Price must be a number").isFloat({ gt: 0 }),
  body("category", "Category is required").notEmpty(),
  body("stock", "Stock must be an integer").isInt({ min: 0 }),
];
