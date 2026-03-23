import prisma from "../../utils/prisma.js";
import ApiError from "../../utils/ApiError.js";
import { clearCart } from "../cart/cart.service.js";

export const placeOrder = async (userId) => {
  const cart = await prisma.cart.findUnique({
    where: { userId },
    include: {
      items: {
        include: { product: true },
      },
    },
  });

  if (!cart || cart.items.length === 0) {
    throw new ApiError(400, "Your cart is empty. Add items before placing an order.");
  }

  for (const item of cart.items) {
    if (item.product.stock < item.quantity) {
      throw new ApiError(
        400,
        `Insufficient stock for "${item.product.name}". Available: ${item.product.stock}.`
      );
    }
  }

  const totalAmount = cart.items.reduce((sum, item) => {
    return sum + parseFloat(item.product.price) * item.quantity;
  }, 0);

  const order = await prisma.$transaction(async (tx) => {
    const newOrder = await tx.order.create({
      data: {
        userId,
        totalAmount,
        items: {
          create: cart.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.product.price,
          })),
        },
      },
      include: {
        items: { include: { product: true } },
      },
    });

    for (const item of cart.items) {
      await tx.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } },
      });
    }

    return newOrder;
  });

  await clearCart(userId);

  return order;
};

export const getMyOrders = async (userId) => {
  return prisma.order.findMany({
    where: { userId },
    include: {
      items: { include: { product: true } },
      payment: true,
    },
    orderBy: { createdAt: "desc" },
  });
};

export const getOrderById = async (orderId, userId, role) => {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: {
      items: { include: { product: true } },
      payment: true,
      user: { select: { id: true, name: true, email: true } },
    },
  });

  if (!order) {
    throw new ApiError(404, "Order not found.");
  }

  if (role !== "admin" && order.userId !== userId) {
    throw new ApiError(403, "You are not authorized to view this order.");
  }

  return order;
};

export const getAllOrders = async () => {
  return prisma.order.findMany({
    include: {
      items: { include: { product: true } },
      payment: true,
      user: { select: { id: true, name: true, email: true } },
    },
    orderBy: { createdAt: "desc" },
  });
};

export const updateOrderStatus = async (orderId, status) => {
  const order = await prisma.order.findUnique({ where: { id: orderId } });

  if (!order) {
    throw new ApiError(404, "Order not found.");
  }

  return prisma.order.update({
    where: { id: orderId },
    data: { status },
    include: {
      items: { include: { product: true } },
      payment: true,
    },
  });
};
