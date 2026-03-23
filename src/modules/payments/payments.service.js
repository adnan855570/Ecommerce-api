import prisma from "../../utils/prisma.js";
import ApiError from "../../utils/ApiError.js";

export const createPayment = async (userId, { orderId, method, transactionId }) => {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { payment: true },
  });

  if (!order) {
    throw new ApiError(404, "Order not found.");
  }

  if (order.userId !== userId) {
    throw new ApiError(403, "You are not authorized to pay for this order.");
  }

  if (order.payment) {
    throw new ApiError(409, "Payment already exists for this order.");
  }

  if (order.status === "cancelled") {
    throw new ApiError(400, "Cannot pay for a cancelled order.");
  }

  const payment = await prisma.$transaction(async (tx) => {
    const newPayment = await tx.payment.create({
      data: {
        orderId,
        amount: order.totalAmount,
        method,
        status: "completed",
        transactionId,
      },
    });

    await tx.order.update({
      where: { id: orderId },
      data: { status: "processing" },
    });

    return newPayment;
  });

  return payment;
};

export const getPaymentByOrder = async (orderId, userId, role) => {
  const payment = await prisma.payment.findUnique({
    where: { orderId },
    include: {
      order: {
        include: { user: { select: { id: true, name: true, email: true } } },
      },
    },
  });

  if (!payment) {
    throw new ApiError(404, "Payment not found for this order.");
  }

  if (role !== "admin" && payment.order.userId !== userId) {
    throw new ApiError(403, "You are not authorized to view this payment.");
  }

  return payment;
};

export const getAllPayments = async () => {
  return prisma.payment.findMany({
    include: {
      order: {
        include: { user: { select: { id: true, name: true, email: true } } },
      },
    },
    orderBy: { createdAt: "desc" },
  });
};
