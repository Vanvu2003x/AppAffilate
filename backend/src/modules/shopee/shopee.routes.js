import { Router } from "express";

import { generateShortLink, getProductOffers } from "./shopee.controller.js";
import { requireAuth } from "../../middlewares/auth.middleware.js";

const router = Router();

router.post("/short-link", requireAuth, generateShortLink);
router.get("/product-offers", requireAuth, getProductOffers);

export default router;
