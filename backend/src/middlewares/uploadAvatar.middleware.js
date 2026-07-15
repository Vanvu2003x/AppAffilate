import fs from "node:fs";
import path from "node:path";

import multer from "multer";

import { ApiError } from "../utils/apiError.js";

const avatarDir = path.resolve("src", "uploads", "avatars");
fs.mkdirSync(avatarDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, avatarDir);
  },
  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();
    cb(null, `${req.user.id}-${Date.now()}${extension}`);
  }
});

export const uploadAvatar = multer({
  storage,
  limits: {
    fileSize: 2 * 1024 * 1024
  },
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      return cb(new ApiError(400, "Avatar must be an image"));
    }

    cb(null, true);
  }
});
