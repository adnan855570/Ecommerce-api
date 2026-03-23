import { Router } from "express";
import * as reviewsController from "./reviews.controller.js";
import { authenticate, authorizeRoles } from "../../middleware/auth.middleware.js";
import { createReviewValidation, updateReviewValidation } from "./reviews.validation.js";
import validate from "../../middleware/validate.middleware.js";

const router = Router();

// Public route
router.get("/product/:productId", reviewsController.getProductReviews);

// Customer routes
router.post("/", authenticate, authorizeRoles("customer"), createReviewValidation, validate, reviewsController.createReview);
router.put("/:id", authenticate, authorizeRoles("customer"), updateReviewValidation, validate, reviewsController.updateReview);

// Customer or admin
router.delete("/:id", authenticate, reviewsController.deleteReview);

export default router;
