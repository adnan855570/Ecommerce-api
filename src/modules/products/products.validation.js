import { body } from "express-validator";

export const createProductValidation = [
  body("name").trim().notEmpty().withMessage("Product name is required."),
  body("price")
    .notEmpty()
    .withMessage("Price is required.")
    .isFloat({ gt: 0 })
    .withMessage("Price must be a positive number."),
  body("stock")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Stock must be a non-negative integer."),
  body("categoryId")
    .notEmpty()
    .withMessage("Category ID is required.")
    .isInt({ gt: 0 })
    .withMessage("Category ID must be a valid integer."),
  body("description").optional().trim(),
  body("imageUrl").optional().trim().isURL().withMessage("Image URL must be valid."),
];

export const updateProductValidation = [
  body("name").optional().trim().notEmpty().withMessage("Product name cannot be empty."),
  body("price")
    .optional()
    .isFloat({ gt: 0 })
    .withMessage("Price must be a positive number."),
  body("stock")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Stock must be a non-negative integer."),
  body("categoryId")
    .optional()
    .isInt({ gt: 0 })
    .withMessage("Category ID must be a valid integer."),
  body("description").optional().trim(),
  body("imageUrl").optional().trim().isURL().withMessage("Image URL must be valid."),
];
