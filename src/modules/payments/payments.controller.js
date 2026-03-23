import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import * as paymentsService from "./payments.service.js";

export const createPayment = asyncHandler(async (req, res) => {
  const payment = await paymentsService.createPayment(req.user.id, req.body);
  return res.status(201).json(new ApiResponse(201, payment, "Payment recorded successfully."));
});

export const getPaymentByOrder = asyncHandler(async (req, res) => {
  const payment = await paymentsService.getPaymentByOrder(
    parseInt(req.params.orderId),
    req.user.id,
    req.user.role
  );
  return res.status(200).json(new ApiResponse(200, payment, "Payment fetched."));
});

export const getAllPayments = asyncHandler(async (req, res) => {
  const payments = await paymentsService.getAllPayments();
  return res.status(200).json(new ApiResponse(200, payments, "All payments fetched."));
});
