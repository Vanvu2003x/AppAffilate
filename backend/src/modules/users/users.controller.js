import { asyncHandler } from "../../utils/asyncHandler.js";
import * as usersService from "./users.service.js";

export const listUsers = asyncHandler(async (req, res) => {
  const users = await usersService.listUsers();
  res.json({ data: users });
});

export const getMyProfile = asyncHandler(async (req, res) => {
  const user = await usersService.getUserById(req.user.id);
  res.json({ data: user });
});

export const updateMyProfile = asyncHandler(async (req, res) => {
  const user = await usersService.updateProfile(req.user.id, req.body, req.file);
  res.json({ data: user });
});

export const changePassword = asyncHandler(async (req, res) => {
  await usersService.changePassword(req.user.id, req.body);
  res.json({ message: "Password updated successfully" });
});

export const getUserById = asyncHandler(async (req, res) => {
  const user = await usersService.getUserById(req.params.id);
  res.json({ data: user });
});
