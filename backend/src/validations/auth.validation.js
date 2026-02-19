import { body } from "express-validator";

export const registerValidation = [
  body("name", "Name is required").notEmpty(),
  body("email", "Valid email is required").isEmail(),
  body("password", "Password must be 6+ characters").isLength({ min: 6 }),
];

export const loginValidation = [
  body("email", "Valid email is required").isEmail(),
  body("password", "Password is required").notEmpty(),
];


