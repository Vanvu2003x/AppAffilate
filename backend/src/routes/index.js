import { Router } from "express";

import affiliateRoutes from "../modules/affiliate/affiliate.routes.js";
import authRoutes from "../modules/auth/auth.routes.js";
import clickRoutes from "../modules/clicks/clicks.routes.js";
import commissionRoutes from "../modules/commissions/commissions.routes.js";
import shopeeRoutes from "../modules/shopee/shopee.routes.js";
import userRoutes from "../modules/users/users.routes.js";
import walletRoutes from "../modules/wallet/wallet.routes.js";
import healthRoutes from "./health.routes.js";
import csrfRoutes from "./csrf.routes.js";

const router = Router();

router.use("/csrf-token", csrfRoutes);
router.use("/health", healthRoutes);
router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/affiliate", affiliateRoutes);
router.use("/clicks", clickRoutes);
router.use("/commissions", commissionRoutes);
router.use("/shopee", shopeeRoutes);
router.use("/wallet", walletRoutes);

export default router;
