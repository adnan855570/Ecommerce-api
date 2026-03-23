import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import * as reviewsService from "./reviews.service.js";

export const createReview = asyncHandler(async (req, res) => {
  const review = await reviewsService.createReview(req.user.id, req.body);
  return res.status(201).json(new ApiResponse(201, review, "Review submitted."));
});

export const getProductReviews = asyncHandler(async (req, res) => {
  const reviews = await reviewsService.getProductReviews(parseInt(req.params.productId));
  return res.status(200).json(new ApiResponse(200, reviews, "Reviews fetched."));
});

export const updateReview = asyncHandler(async (req, res) => {
  const review = await reviewsService.updateReview(
    req.user.id,
    parseInt(req.params.id),
    req.body
  );
  return res.status(200).json(new ApiResponse(200, review, "Review updated."));
});

export const deleteReview = asyncHandler(async (req, res) => {
  await reviewsService.deleteReview(req.user.id, parseInt(req.params.id), req.user.role);
  return res.status(200).json(new ApiResponse(200, null, "Review deleted."));
});

