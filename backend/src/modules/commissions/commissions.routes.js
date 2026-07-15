import { Router } from "express";

import { listCommissions } from "./commissions.controller.js";
import { requireAuth } from "../../middlewares/auth.middleware.js";

const router = Router();

router.get("/", requireAuth, listCommissions);

export default router;
