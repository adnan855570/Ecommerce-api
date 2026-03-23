import { Router } from "express";
import * as ordersController from "./orders.controller.js";
import { authenticate, authorizeRoles } from "../../middleware/auth.middleware.js";
import { updateOrderStatusValidation } from "./orders.validation.js";
import validate from "../../middleware/validate.middleware.js";

const router = Router();

// Customer routes
router.post("/", authenticate, authorizeRoles("customer"), ordersController.placeOrder);
router.get("/my", authenticate, authorizeRoles("customer"), ordersController.getMyOrders);

// Admin routes
router.get("/", authenticate, authorizeRoles("admin"), ordersController.getAllOrders);
router.patch("/:id/status", authenticate, authorizeRoles("admin"), updateOrderStatusValidation, validate, ordersController.updateOrderStatus);

// Shared (customer sees own, admin sees any)
router.get("/:id", authenticate, ordersController.getOrderById);

export default router;
