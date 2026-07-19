import jwt from "jsonwebtoken";

import { prisma } from "../config/database.js";
import { env } from "../config/env.js";
import { ApiError } from "../utils/apiError.js";
import { getAuthCookie } from "../utils/cookies.js";

export async function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  let token = getAuthCookie(req);

  if (!token && authHeader) {
    const [type, headerToken] = authHeader.split(" ");

    if (type === "Bearer" && headerToken) {
      token = headerToken;
    }
  }

  if (!token) {
    return next(new ApiError(401, "Missing authentication token"));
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
        createdAt: true,
      },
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
