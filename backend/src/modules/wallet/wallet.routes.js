import { Router } from "express";

import {
  createBankAccount,
  deleteBankAccount,
  getMyWallet,
  listBankAccounts,
  listBanks,
  updateBankAccount
} from "./wallet.controller.js";
import { requireAuth } from "../../middlewares/auth.middleware.js";

const router = Router();

router.get("/", requireAuth, getMyWallet);
router.get("/banks", requireAuth, listBanks);
router.get("/bank-accounts", requireAuth, listBankAccounts);
router.post("/bank-accounts", requireAuth, createBankAccount);
router.patch("/bank-accounts/:id", requireAuth, updateBankAccount);
router.delete("/bank-accounts/:id", requireAuth, deleteBankAccount);

export default router;
