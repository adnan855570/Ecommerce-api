import { Router } from "express";
import * as productsController from "./products.controller.js";
import { authenticate, authorizeRoles } from "../../middleware/auth.middleware.js";
import { createProductValidation, updateProductValidation } from "./products.validation.js";
import validate from "../../middleware/validate.middleware.js";

const router = Router();

// Public routes
router.get("/", productsController.getAllProducts);
router.get("/:id", productsController.getProductById);

// Admin routes
router.post("/", authenticate, authorizeRoles("admin"), createProductValidation, validate, productsController.createProduct);
router.put("/:id", authenticate, authorizeRoles("admin"), updateProductValidation, validate, productsController.updateProduct);
router.delete("/:id", authenticate, authorizeRoles("admin"), productsController.deleteProduct);

export default router;
