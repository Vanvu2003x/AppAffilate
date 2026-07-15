import { Router } from "express";

import {
  changePassword,
  getMyProfile,
  getUserById,
  listUsers,
  updateMyProfile
} from "./users.controller.js";
import { requireAuth } from "../../middlewares/auth.middleware.js";
import { uploadAvatar } from "../../middlewares/uploadAvatar.middleware.js";

const router = Router();

router.get("/", requireAuth, listUsers);
router.get("/me", requireAuth, getMyProfile);
router.patch("/me", requireAuth, uploadAvatar.single("avatar"), updateMyProfile);
router.patch("/me/password", requireAuth, changePassword);
router.get("/:id", requireAuth, getUserById);

export default router;
