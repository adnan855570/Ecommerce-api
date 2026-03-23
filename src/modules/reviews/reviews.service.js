import prisma from "../../utils/prisma.js";
import ApiError from "../../utils/ApiError.js";

export const createReview = async (userId, { productId, rating, comment }) => {
  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product) {
    throw new ApiError(404, "Product not found.");
  }

  const hasPurchased = await prisma.orderItem.findFirst({
    where: {
      productId,
      order: {
        userId,
        status: "delivered",
      },
    },
  });

  if (!hasPurchased) {
    throw new ApiError(403, "You can only review products you have purchased and received.");
  }

  const existingReview = await prisma.review.findUnique({
    where: { userId_productId: { userId, productId } },
  });

  if (existingReview) {
    throw new ApiError(409, "You have already reviewed this product.");
  }

  return prisma.review.create({
    data: { userId, productId, rating, comment },
    include: {
      user: { select: { id: true, name: true } },
      product: { select: { id: true, name: true } },
    },
  });
};

export const getProductReviews = async (productId) => {
  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product) {
    throw new ApiError(404, "Product not found.");
  }

  return prisma.review.findMany({
    where: { productId },
    include: { user: { select: { id: true, name: true } } },
    orderBy: { createdAt: "desc" },
  });
};

export const updateReview = async (userId, reviewId, data) => {
  const review = await prisma.review.findUnique({ where: { id: reviewId } });

  if (!review) {
    throw new ApiError(404, "Review not found.");
  }

  if (review.userId !== userId) {
    throw new ApiError(403, "You are not authorized to update this review.");
  }

  return prisma.review.update({
    where: { id: reviewId },
    data,
    include: { user: { select: { id: true, name: true } } },
  });
};

export const deleteReview = async (userId, reviewId, role) => {
  const review = await prisma.review.findUnique({ where: { id: reviewId } });

  if (!review) {
    throw new ApiError(404, "Review not found.");
  }

  if (role !== "admin" && review.userId !== userId) {
    throw new ApiError(403, "You are not authorized to delete this review.");
  }

  await prisma.review.delete({ where: { id: reviewId } });
};
