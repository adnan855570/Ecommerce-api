import { body } from "express-validator";

export const createPaymentValidation = [
  body("orderId")
    .notEmpty()
    .withMessage("Order ID is required.")
    .isInt({ gt: 0 })
    .withMessage("Order ID must be a valid integer."),
  body("method")
    .trim()
    .notEmpty()
    .withMessage("Payment method is required.")
    .isIn(["credit_card", "debit_card", "paypal", "bank_transfer", "cash_on_delivery"])
    .withMessage("Invalid payment method."),
  body("transactionId").optional().trim(),
];
