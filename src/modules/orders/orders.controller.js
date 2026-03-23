import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import * as ordersService from "./orders.service.js";

export const placeOrder = asyncHandler(async (req, res) => {
  const order = await ordersService.placeOrder(req.user.id);
  return res.status(201).json(new ApiResponse(201, order, "Order placed successfully."));
});

export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await ordersService.getMyOrders(req.user.id);
  return res.status(200).json(new ApiResponse(200, orders, "Orders fetched."));
});

export const getOrderById = asyncHandler(async (req, res) => {
  const order = await ordersService.getOrderById(
    parseInt(req.params.id),
    req.user.id,
    req.user.role
  );
  return res.status(200).json(new ApiResponse(200, order, "Order fetched."));
});

export const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await ordersService.getAllOrders();
  return res.status(200).json(new ApiResponse(200, orders, "All orders fetched."));
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await ordersService.updateOrderStatus(
    parseInt(req.params.id),
    req.body.status
  );
  return res.status(200).json(new ApiResponse(200, order, "Order status updated."));
});
