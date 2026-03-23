import { body } from "express-validator";

export const addToCartValidation = [
  body("productId")
    .notEmpty()
    .withMessage("Product ID is required.")
    .isInt({ gt: 0 })
    .withMessage("Product ID must be a valid integer."),
  body("quantity")
    .optional()
    .isInt({ gt: 0 })
    .withMessage("Quantity must be a positive integer."),
];

export const updateCartItemValidation = [
  body("quantity")
    .notEmpty()
    .withMessage("Quantity is required.")
    .isInt({ gt: 0 })
    .withMessage("Quantity must be a positive integer."),
];
