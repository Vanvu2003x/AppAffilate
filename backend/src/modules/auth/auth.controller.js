import { asyncHandler } from "../../utils/asyncHandler.js";
import * as authService from "./auth.service.js";
import { setAuthCookie, clearAuthCookie } from "../../utils/cookies.js";

export const register = asyncHandler(async (req, res) => {
  const result = await authService.register(req.body);
  setAuthCookie(res, result.token);
  res.status(201).json({ user: result.user });
});

export const login = asyncHandler(async (req, res) => {
  const result = await authService.login(req.body);
  setAuthCookie(res, result.token);
  res.json({ user: result.user });
});

export const loginWithGoogle = asyncHandler(async (req, res) => {
  const result = await authService.loginWithGoogle(req.body);
  setAuthCookie(res, result.token);
  res.json({ user: result.user });
});

export const getProfile = asyncHandler(async (req, res) => {
  const result = await authService.getProfile(req.user.id);
  res.json(result);
});

export const logout = asyncHandler(async (req, res) => {
  clearAuthCookie(res);
  res.json({ message: "Logged out successfully" });
});
