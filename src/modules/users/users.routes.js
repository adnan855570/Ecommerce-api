import { Router } from "express";
import * as usersController from "./users.controller.js";
import { authenticate, authorizeRoles } from "../../middleware/auth.middleware.js";
import { updateProfileValidation } from "./users.validation.js";
import validate from "../../middleware/validate.middleware.js";

const router = Router();

// Customer routes
router.get("/profile", authenticate, usersController.getProfile);
router.put("/profile", authenticate, updateProfileValidation, validate, usersController.updateProfile);

// Admin routes
router.get("/", authenticate, authorizeRoles("admin"), usersController.getAllUsers);
router.get("/:id", authenticate, authorizeRoles("admin"), usersController.getUserById);
router.delete("/:id", authenticate, authorizeRoles("admin"), usersController.deleteUser);

export default router;
