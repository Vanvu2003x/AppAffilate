import bcrypt from "bcryptjs";

import { prisma } from "../../config/database.js";
import { ApiError } from "../../utils/apiError.js";

const PASSWORD_SALT_ROUNDS = 12;
const GENDERS = new Set(["MALE", "FEMALE", "OTHER", "PRIVATE"]);

export async function listUsers() {
  return prisma.user.findMany({
    select: userWithProfileSelect(),
    orderBy: {
      createdAt: "desc"
    }
  }).then((users) => users.map(toProfileResponse));
}

export async function getUserById(id) {
  const user = await prisma.user.findUnique({
    where: { id },
    select: userWithProfileSelect()
  });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return toProfileResponse(await ensureProfile(user));
}

export async function updateProfile(userId, payload, avatarFile) {
  const profileData = buildProfileData(payload, avatarFile);

  if (Object.keys(profileData).length === 0) {
    throw new ApiError(400, "No profile fields to update");
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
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
      updatedAt: true,
      profile: true
    }
  });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const [updatedUser, profile] = await prisma.$transaction([
    avatarFile
      ? prisma.user.update({
          where: { id: userId },
          data: { avatarUrl: profileData.avatarUrl },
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
            updatedAt: true,
            profile: true
          }
        })
      : prisma.user.findUnique({
          where: { id: userId },
          select: userWithProfileSelect()
        }),
    prisma.profile.upsert({
      where: { userId },
      update: profileData,
      create: {
        userId,
        referralCode: await createProfileReferralCode(user.email),
        ...profileData
      }
    })
  ]);

  return toProfileResponse({
    ...updatedUser,
    profile
  });
}

export async function changePassword(userId, payload) {
  if (!payload?.currentPassword || !payload?.newPassword) {
    throw new ApiError(400, "Current password and new password are required");
  }

  if (payload.newPassword.length < 6) {
    throw new ApiError(400, "New password must be at least 6 characters");
  }

  const user = await prisma.user.findUnique({
    where: { id: userId }
  });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const isPasswordValid = await bcrypt.compare(payload.currentPassword, user.passwordHash);

  if (!isPasswordValid) {
    throw new ApiError(401, "Current password is incorrect");
  }

  const passwordHash = await bcrypt.hash(payload.newPassword, PASSWORD_SALT_ROUNDS);

  await prisma.user.update({
    where: { id: userId },
    data: { passwordHash }
  });
}

function userWithProfileSelect() {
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
    updatedAt: true,
    profile: true
  };
}

async function ensureProfile(user) {
  if (user.profile) {
    return user;
  }

  const profile = await prisma.profile.create({
    data: {
      userId: user.id,
      fullName: user.name,
      displayName: user.username || user.name,
      avatarUrl: user.avatarUrl,
      referralCode: await createProfileReferralCode(user.email)
    }
  });

  return {
    ...user,
    profile
  };
}

function buildProfileData(payload, avatarFile) {
  const data = {};

  assignString(data, "fullName", payload?.fullName);
  assignString(data, "displayName", payload?.displayName);
  assignString(data, "phone", payload?.phone);
  assignString(data, "bio", payload?.bio);
  assignString(data, "address", payload?.address);

  if (payload?.dob !== undefined) {
    const dob = payload.dob ? new Date(payload.dob) : null;

    if (dob && Number.isNaN(dob.getTime())) {
      throw new ApiError(400, "dob must be a valid date");
    }

    data.dob = dob;
  }

  if (payload?.gender !== undefined) {
    const gender = String(payload.gender).trim().toUpperCase();

    if (!GENDERS.has(gender)) {
      throw new ApiError(400, "gender must be MALE, FEMALE, OTHER, or PRIVATE");
    }

    data.gender = gender;
  }

  if (avatarFile) {
    data.avatarUrl = `/uploads/avatars/${avatarFile.filename}`;
  }

  return data;
}

function assignString(data, key, value) {
  if (value !== undefined) {
    const text = String(value).trim();
    data[key] = text || null;
  }
}

function toProfileResponse(user) {
  const profile = user.profile;

  return {
    id: profile?.id || null,
    userId: user.id,
    gmail: user.email,
    fullName: profile?.fullName || user.name || null,
    displayName: profile?.displayName || user.username || user.name || null,
    avatar: profile?.avatarUrl || user.avatarUrl || null,
    phone: profile?.phone || null,
    dob: profile?.dob || null,
    gender: profile?.gender || "PRIVATE",
    bio: profile?.bio || null,
    address: profile?.address || null,
    referralCode: profile?.referralCode || user.referralCode,
    authProvider: user.authProvider,
    role: user.role,
    createdAt: profile?.createdAt || user.createdAt,
    updatedAt: profile?.updatedAt || user.updatedAt
  };
}

async function createProfileReferralCode(email) {
  const base = email.split("@")[0].replace(/[^a-z0-9]/g, "").slice(0, 8) || "user";
  let referralCode = `${base}${Math.floor(1000 + Math.random() * 9000)}`;

  while (await prisma.profile.findUnique({ where: { referralCode } })) {
    referralCode = `${base}${Math.floor(1000 + Math.random() * 9000)}`;
  }

  return referralCode;
}
