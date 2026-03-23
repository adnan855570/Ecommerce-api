import { body } from "express-validator";

export const updateOrderStatusValidation = [
  body("status")
    .notEmpty()
    .withMessage("Status is required.")
    .isIn(["pending", "processing", "shipped", "delivered", "cancelled"])
    .withMessage("Invalid order status."),
];
