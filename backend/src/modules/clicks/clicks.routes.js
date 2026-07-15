import { Router } from "express";

import { listClicks, trackClick } from "./clicks.controller.js";
import { requireAuth } from "../../middlewares/auth.middleware.js";

const router = Router();

router.get("/", requireAuth, listClicks);
router.post("/", trackClick);

export default router;
