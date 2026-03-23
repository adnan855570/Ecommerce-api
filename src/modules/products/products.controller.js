import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import * as productsService from "./products.service.js";

export const createProduct = asyncHandler(async (req, res) => {
  const product = await productsService.createProduct(req.body);
  return res.status(201).json(new ApiResponse(201, product, "Product created."));
});

export const getAllProducts = asyncHandler(async (req, res) => {
  const result = await productsService.getAllProducts(req.query);
  return res.status(200).json(new ApiResponse(200, result, "Products fetched."));
});

export const getProductById = asyncHandler(async (req, res) => {
  const product = await productsService.getProductById(parseInt(req.params.id));
  return res.status(200).json(new ApiResponse(200, product, "Product fetched."));
});

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await productsService.updateProduct(parseInt(req.params.id), req.body);
  return res.status(200).json(new ApiResponse(200, product, "Product updated."));
});

export const deleteProduct = asyncHandler(async (req, res) => {
  await productsService.deleteProduct(parseInt(req.params.id));
  return res.status(200).json(new ApiResponse(200, null, "Product deleted."));
});
