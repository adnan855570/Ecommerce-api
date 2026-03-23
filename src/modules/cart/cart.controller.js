import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import * as cartService from "./cart.service.js";

export const getCart = asyncHandler(async (req, res) => {
  const cart = await cartService.getCart(req.user.id);
  return res.status(200).json(new ApiResponse(200, cart, "Cart fetched."));
});

export const addToCart = asyncHandler(async (req, res) => {
  const cart = await cartService.addToCart(req.user.id, req.body);
  return res.status(200).json(new ApiResponse(200, cart, "Item added to cart."));
});

export const updateCartItem = asyncHandler(async (req, res) => {
  const cart = await cartService.updateCartItem(req.user.id, parseInt(req.params.itemId), req.body);
  return res.status(200).json(new ApiResponse(200, cart, "Cart item updated."));
});

export const removeCartItem = asyncHandler(async (req, res) => {
  const cart = await cartService.removeCartItem(req.user.id, parseInt(req.params.itemId));
  return res.status(200).json(new ApiResponse(200, cart, "Item removed from cart."));
});
