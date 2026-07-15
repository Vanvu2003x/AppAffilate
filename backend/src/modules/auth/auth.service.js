import bcrypt from "bcryptjs";
import { OAuth2Client } from "google-auth-library";
import jwt from "jsonwebtoken";

import { prisma } from "../../config/database.js";
import { env } from "../../config/env.js";
import { ApiError } from "../../utils/apiError.js";

const PASSWORD_SALT_ROUNDS = 12;
const googleClient = new OAuth2Client(env.googleClientId || undefined);

export async function register(payload) {
  const email = normalizeEmail(payload?.email);

  if (!email || !payload?.password) {
    throw new ApiError(400, "Email and password are required");
  }

  if (payload.password.length < 6) {
    throw new ApiError(400, "Password must be at least 6 characters");
  }

  const existedUser = await prisma.user.findUnique({
    where: { email }
  });

  if (existedUser) {
    throw new ApiError(409, "Email is already registered");
  }

  const passwordHash = await bcrypt.hash(payload.password, PASSWORD_SALT_ROUNDS);
  const user = await prisma.user.create({
    data: {
      email,
      passwordHash,
      name: payload.name || null,
      referralCode: await createReferralCode(email),
      profile: {
        create: {
          fullName: payload.name || null,
          displayName: payload.username || payload.name || null,
          referralCode: await createProfileReferralCode(email)
        }
      }
    },
    select: publicUserSelect()
  });

  return {
    user,
    token: signToken(user)
  };
}

export async function login(payload) {
  const email = normalizeEmail(payload?.email);

  if (!email || !payload?.password) {
    throw new ApiError(400, "Email and password are required");
  }

  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }

  const isPasswordValid = await bcrypt.compare(payload.password, user.passwordHash);

  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid email or password");
  }

  return {
    user: toPublicUser(user),
    token: signToken(user)
  };
}

export async function loginWithGoogle(payload) {
  if (!payload?.idToken) {
    throw new ApiError(400, "Google idToken is required");
  }

  if (!env.googleClientId) {
    throw new ApiError(500, "Google OAuth client ID is not configured");
  }

  const ticket = await googleClient.verifyIdToken({
    idToken: payload.idToken,
    audience: env.googleClientId
  });
  const googleProfile = ticket.getPayload();

  if (!googleProfile?.email || !googleProfile.email_verified) {
    throw new ApiError(401, "Google email is not verified");
  }

  const email = normalizeEmail(googleProfile.email);
  const name = payload.username || payload.name || googleProfile.name || email.split("@")[0];

  const user = await prisma.user.upsert({
    where: { email },
    update: {
      googleId: googleProfile.sub,
      authProvider: "GOOGLE",
      name,
      username: payload.username || null,
      avatarUrl: googleProfile.picture || null
    },
    create: {
      email,
      passwordHash: "",
      googleId: googleProfile.sub,
      authProvider: "GOOGLE",
      name,
      username: payload.username || null,
      avatarUrl: googleProfile.picture || null,
      referralCode: await createReferralCode(email),
      profile: {
        create: {
          fullName: name,
          displayName: payload.username || name,
          avatarUrl: googleProfile.picture || null,
          referralCode: await createProfileReferralCode(email)
        }
      }
    },
    select: publicUserSelect()
  });

  return {
    user,
    token: signToken(user)
  };
}

export async function getProfile(userId) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: publicUserSelect()
  });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return user;
}

function normalizeEmail(email) {
  return typeof email === "string" ? email.trim().toLowerCase() : "";
}

function publicUserSelect() {
  return {
    id: true,
    email: true,
    name: true,
    username: true,
    avatarUrl: true,
    authProvider: true,
    role: true,
    referralCode: true,
    createdAt: true,
    profile: true
  };
}

function toPublicUser(user) {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    username: user.username,
    avatarUrl: user.avatarUrl,
    authProvider: user.authProvider,
    role: user.role,
    referralCode: user.referralCode,
    createdAt: user.createdAt
  };
}

function signToken(user) {
  return jwt.sign(
    {
      email: user.email,
      role: user.role
    },
    env.jwtSecret,
    {
      subject: user.id,
      expiresIn: env.jwtExpiresIn
    }
  );
}

async function createReferralCode(email) {
  const base = email.split("@")[0].replace(/[^a-z0-9]/g, "").slice(0, 8) || "user";
  let referralCode = `${base}${Math.floor(1000 + Math.random() * 9000)}`;

  while (await prisma.user.findUnique({ where: { referralCode } })) {
    referralCode = `${base}${Math.floor(1000 + Math.random() * 9000)}`;
  }

  return referralCode;
}

async function createProfileReferralCode(email) {
  const base = email.split("@")[0].replace(/[^a-z0-9]/g, "").slice(0, 8) || "user";
  let referralCode = `${base}${Math.floor(1000 + Math.random() * 9000)}`;

  while (await prisma.profile.findUnique({ where: { referralCode } })) {
    referralCode = `${base}${Math.floor(1000 + Math.random() * 9000)}`;
  }

  return referralCode;
}
