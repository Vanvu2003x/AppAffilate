import jwt from "jsonwebtoken";

import { prisma } from "../config/database.js";
import { env } from "../config/env.js";
import { ApiError } from "../utils/apiError.js";

export async function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return next(new ApiError(401, "Missing authorization header"));
  }

  const [type, token] = authHeader.split(" ");

  if (type !== "Bearer" || !token) {
    return next(new ApiError(401, "Invalid authorization header"));
  }

  try {
    const decoded = jwt.verify(token, env.jwtSecret);
    const user = await prisma.user.findUnique({
      where: { id: decoded.sub },
      select: {
        id: true,
        email: true,
        name: true,
        username: true,
        avatarUrl: true,
        authProvider: true,
        role: true,
        referralCode: true,
        createdAt: true
      }
    });

    if (!user) {
      return next(new ApiError(401, "User no longer exists"));
    }

    req.user = user;
  } catch (error) {
    return next(new ApiError(401, "Invalid or expired token"));
  }

  next();
}
