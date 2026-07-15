import { asyncHandler } from "../../utils/asyncHandler.js";
import * as walletService from "./wallet.service.js";

export const getMyWallet = asyncHandler(async (req, res) => {
  const wallet = await walletService.getOrCreateWallet(req.user.id);
  res.json({ data: wallet });
});

export const listBanks = asyncHandler(async (req, res) => {
  const banks = await walletService.listBanks();
  res.json({ data: banks });
});

export const listBankAccounts = asyncHandler(async (req, res) => {
  const accounts = await walletService.listBankAccounts(req.user.id);
  res.json({ data: accounts });
});

export const createBankAccount = asyncHandler(async (req, res) => {
  const account = await walletService.createBankAccount(req.user.id, req.body);
  res.status(201).json({ data: account });
});

export const updateBankAccount = asyncHandler(async (req, res) => {
  const account = await walletService.updateBankAccount(req.user.id, req.params.id, req.body);
  res.json({ data: account });
});

export const deleteBankAccount = asyncHandler(async (req, res) => {
  await walletService.deleteBankAccount(req.user.id, req.params.id);
  res.status(204).send();
});
