import { Router } from "express";
import * as authController from "./auth.controller.js";
import { registerValidation, loginValidation } from "./auth.validation.js";
import validate from "../../middleware/validate.middleware.js";

const router = Router();

router.post("/register", registerValidation, validate, authController.register);
router.post("/login", loginValidation, validate, authController.login);

export default router;
