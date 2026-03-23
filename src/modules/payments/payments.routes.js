import { Router } from "express";
import * as paymentsController from "./payments.controller.js";
import { authenticate, authorizeRoles } from "../../middleware/auth.middleware.js";
import { createPaymentValidation } from "./payments.validation.js";
import validate from "../../middleware/validate.middleware.js";

const router = Router();

// Customer routes
router.post("/", authenticate, authorizeRoles("customer"), createPaymentValidation, validate, paymentsController.createPayment);
router.get("/order/:orderId", authenticate, paymentsController.getPaymentByOrder);

// Admin routes
router.get("/", authenticate, authorizeRoles("admin"), paymentsController.getAllPayments);

export default router;
