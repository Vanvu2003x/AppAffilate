import { Router } from "express";

import { getProfile, login, loginWithGoogle, register } from "./auth.controller.js";
import { requireAuth } from "../../middlewares/auth.middleware.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/google", loginWithGoogle);
router.get("/me", requireAuth, getProfile);

export default router;
