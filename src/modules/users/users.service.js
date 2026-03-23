import bcrypt from "bcryptjs";
import prisma from "../../utils/prisma.js";
import ApiError from "../../utils/ApiError.js";

export const getProfile = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, name: true, email: true, role: true, createdAt: true },
  });

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  return user;
};

export const updateProfile = async (userId, data) => {
  const { name, email, password } = data;

  if (email) {
    const existing = await prisma.user.findFirst({
      where: { email, NOT: { id: userId } },
    });
    if (existing) {
      throw new ApiError(409, "Email is already taken.");
    }
  }

  const updateData = {};
  if (name) updateData.name = name;
  if (email) updateData.email = email;
  if (password) updateData.password = await bcrypt.hash(password, 12);

  const user = await prisma.user.update({
    where: { id: userId },
    data: updateData,
    select: { id: true, name: true, email: true, role: true, updatedAt: true },
  });

  return user;
};

export const getAllUsers = async () => {
  return prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
    },
    orderBy: { createdAt: "desc" },
  });
};

export const getUserById = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, name: true, email: true, role: true, createdAt: true },
  });

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  return user;
};

export const deleteUser = async (userId) => {
  await getUserById(userId);
  await prisma.user.delete({ where: { id: userId } });
};
