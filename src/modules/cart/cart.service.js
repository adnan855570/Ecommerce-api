import prisma from "../../utils/prisma.js";
import ApiError from "../../utils/ApiError.js";

const getOrCreateCart = async (userId) => {
  let cart = await prisma.cart.findUnique({
    where: { userId },
    include: {
      items: {
        include: { product: true },
      },
    },
  });

  if (!cart) {
    cart = await prisma.cart.create({
      data: { userId },
      include: {
        items: {
          include: { product: true },
        },
      },
    });
  }

  return cart;
};

export const getCart = async (userId) => {
  const cart = await getOrCreateCart(userId);

  const total = cart.items.reduce((sum, item) => {
    return sum + parseFloat(item.product.price) * item.quantity;
  }, 0);

  return { ...cart, total: total.toFixed(2) };
};

export const addToCart = async (userId, { productId, quantity = 1 }) => {
  const product = await prisma.product.findUnique({ where: { id: productId } });

  if (!product) {
    throw new ApiError(404, "Product not found.");
  }

  if (product.stock < quantity) {
    throw new ApiError(400, `Only ${product.stock} units available in stock.`);
  }

  const cart = await getOrCreateCart(userId);

  const existingItem = await prisma.cartItem.findUnique({
    where: { cartId_productId: { cartId: cart.id, productId } },
  });

  if (existingItem) {
    const newQty = existingItem.quantity + quantity;

    if (product.stock < newQty) {
      throw new ApiError(400, `Only ${product.stock} units available in stock.`);
    }

    await prisma.cartItem.update({
      where: { id: existingItem.id },
      data: { quantity: newQty },
    });
  } else {
    await prisma.cartItem.create({
      data: { cartId: cart.id, productId, quantity },
    });
  }

  return getCart(userId);
};

export const updateCartItem = async (userId, itemId, { quantity }) => {
  const item = await prisma.cartItem.findUnique({
    where: { id: itemId },
    include: { cart: true, product: true },
  });

  if (!item || item.cart.userId !== userId) {
    throw new ApiError(404, "Cart item not found.");
  }

  if (item.product.stock < quantity) {
    throw new ApiError(400, `Only ${item.product.stock} units available in stock.`);
  }

  await prisma.cartItem.update({
    where: { id: itemId },
    data: { quantity },
  });

  return getCart(userId);
};

export const removeCartItem = async (userId, itemId) => {
  const item = await prisma.cartItem.findUnique({
    where: { id: itemId },
    include: { cart: true },
  });

  if (!item || item.cart.userId !== userId) {
    throw new ApiError(404, "Cart item not found.");
  }

  await prisma.cartItem.delete({ where: { id: itemId } });

  return getCart(userId);
};

export const clearCart = async (userId) => {
  const cart = await prisma.cart.findUnique({ where: { userId } });

  if (cart) {
    await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
  }
};
