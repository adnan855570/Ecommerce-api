import { Router } from "express";
import * as cartController from "./cart.controller.js";
import { authenticate, authorizeRoles } from "../../middleware/auth.middleware.js";
import { addToCartValidation, updateCartItemValidation } from "./cart.validation.js";
import validate from "../../middleware/validate.middleware.js";

const router = Router();

router.use(authenticate, authorizeRoles("customer"));

router.get("/", cartController.getCart);
router.post("/items", addToCartValidation, validate, cartController.addToCart);
router.put("/items/:itemId", updateCartItemValidation, validate, cartController.updateCartItem);
router.delete("/items/:itemId", cartController.removeCartItem);

export default router;
