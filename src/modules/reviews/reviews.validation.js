import { body } from "express-validator";

export const createReviewValidation = [
  body("productId")
    .notEmpty()
    .withMessage("Product ID is required.")
    .isInt({ gt: 0 })
    .withMessage("Product ID must be a valid integer."),
  body("rating")
    .notEmpty()
    .withMessage("Rating is required.")
    .isInt({ min: 1, max: 5 })
    .withMessage("Rating must be between 1 and 5."),
  body("comment").optional().trim(),
];

export const updateReviewValidation = [
  body("rating")
    .optional()
    .isInt({ min: 1, max: 5 })
    .withMessage("Rating must be between 1 and 5."),
  body("comment").optional().trim(),
];
