import { Router } from "express";

import { createShopeeAffiliateLink } from "./affiliate.controller.js";
import { requireAuth } from "../../middlewares/auth.middleware.js";

const router = Router();

router.post("/links", requireAuth, createShopeeAffiliateLink);

export default router;
