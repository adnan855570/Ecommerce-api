import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import * as categoriesService from "./categories.service.js";

export const createCategory = asyncHandler(async (req, res) => {
  const category = await categoriesService.createCategory(req.body);
  return res.status(201).json(new ApiResponse(201, category, "Category created."));
});

export const getAllCategories = asyncHandler(async (req, res) => {
  const categories = await categoriesService.getAllCategories();
  return res.status(200).json(new ApiResponse(200, categories, "Categories fetched."));
});

export const getCategoryById = asyncHandler(async (req, res) => {
  const category = await categoriesService.getCategoryById(parseInt(req.params.id));
  return res.status(200).json(new ApiResponse(200, category, "Category fetched."));
});

export const updateCategory = asyncHandler(async (req, res) => {
  const category = await categoriesService.updateCategory(parseInt(req.params.id), req.body);
  return res.status(200).json(new ApiResponse(200, category, "Category updated."));
});

export const deleteCategory = asyncHandler(async (req, res) => {
  await categoriesService.deleteCategory(parseInt(req.params.id));
  return res.status(200).json(new ApiResponse(200, null, "Category deleted."));
});
