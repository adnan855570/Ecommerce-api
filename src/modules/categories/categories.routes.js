import { Router } from "express";
import * as categoriesController from "./categories.controller.js";
import { authenticate, authorizeRoles } from "../../middleware/auth.middleware.js";
import { createCategoryValidation, updateCategoryValidation } from "./categories.validation.js";
import validate from "../../middleware/validate.middleware.js";

const router = Router();

// Public routes
router.get("/", categoriesController.getAllCategories);
router.get("/:id", categoriesController.getCategoryById);

// Admin routes
router.post("/", authenticate, authorizeRoles("admin"), createCategoryValidation, validate, categoriesController.createCategory);
router.put("/:id", authenticate, authorizeRoles("admin"), updateCategoryValidation, validate, categoriesController.updateCategory);
router.delete("/:id", authenticate, authorizeRoles("admin"), categoriesController.deleteCategory);

export default router;
