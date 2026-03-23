import prisma from "../../utils/prisma.js";
import ApiError from "../../utils/ApiError.js";

export const createProduct = async (data) => {
  const { name, description, price, stock, imageUrl, categoryId } = data;

  return prisma.product.create({
    data: {
      name,
      description,
      price,
      stock: stock ?? 0,
      imageUrl,
      categoryId,
    },
    include: { category: true },
  });
};

export const getAllProducts = async (query) => {
  const { search, categoryId, minPrice, maxPrice, page = 1, limit = 10 } = query;

  const where = {};

  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { description: { contains: search, mode: "insensitive" } },
    ];
  }

  if (categoryId) {
    where.categoryId = parseInt(categoryId);
  }

  if (minPrice || maxPrice) {
    where.price = {};
    if (minPrice) where.price.gte = parseFloat(minPrice);
    if (maxPrice) where.price.lte = parseFloat(maxPrice);
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);
  const take = parseInt(limit);

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: { category: true },
      orderBy: { createdAt: "desc" },
      skip,
      take,
    }),
    prisma.product.count({ where }),
  ]);

  return {
    products,
    pagination: {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / parseInt(limit)),
    },
  };
};

export const getProductById = async (id) => {
  const product = await prisma.product.findUnique({
    where: { id },
    include: {
      category: true,
      reviews: {
        include: { user: { select: { id: true, name: true } } },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!product) {
    throw new ApiError(404, "Product not found.");
  }

  return product;
};

export const updateProduct = async (id, data) => {
  await getProductById(id);

  return prisma.product.update({
    where: { id },
    data,
    include: { category: true },
  });
};

export const deleteProduct = async (id) => {
  await getProductById(id);
  await prisma.product.delete({ where: { id } });
};
