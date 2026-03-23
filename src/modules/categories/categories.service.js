import prisma from "../../utils/prisma.js";
import ApiError from "../../utils/ApiError.js";

export const createCategory = async ({ name, description }) => {
  return prisma.category.create({
    data: { name, description },
  });
};

export const getAllCategories = async () => {
  return prisma.category.findMany({
    orderBy: { name: "asc" },
  });
};

export const getCategoryById = async (id) => {
  const category = await prisma.category.findUnique({ where: { id } });

  if (!category) {
    throw new ApiError(404, "Category not found.");
  }

  return category;
};

export const updateCategory = async (id, data) => {
  await getCategoryById(id);

  return prisma.category.update({
    where: { id },
    data,
  });
};

export const deleteCategory = async (id) => {
  await getCategoryById(id);
  await prisma.category.delete({ where: { id } });
};
