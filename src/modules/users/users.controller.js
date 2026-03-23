import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import * as usersService from "./users.service.js";

export const getProfile = asyncHandler(async (req, res) => {
  const user = await usersService.getProfile(req.user.id);
  return res.status(200).json(new ApiResponse(200, user, "Profile fetched."));
});

export const updateProfile = asyncHandler(async (req, res) => {
  const user = await usersService.updateProfile(req.user.id, req.body);
  return res.status(200).json(new ApiResponse(200, user, "Profile updated."));
});

export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await usersService.getAllUsers();
  return res.status(200).json(new ApiResponse(200, users, "Users fetched."));
});

export const getUserById = asyncHandler(async (req, res) => {
  const user = await usersService.getUserById(parseInt(req.params.id));
  return res.status(200).json(new ApiResponse(200, user, "User fetched."));
});

export const deleteUser = asyncHandler(async (req, res) => {
  await usersService.deleteUser(parseInt(req.params.id));
  return res.status(200).json(new ApiResponse(200, null, "User deleted."));
});
