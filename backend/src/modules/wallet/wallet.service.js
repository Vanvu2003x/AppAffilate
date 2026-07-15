import { prisma } from "../../config/database.js";
import { ApiError } from "../../utils/apiError.js";
import { getBanks } from "./walletBankProvider.service.js";

export async function getOrCreateWallet(userId) {
  return prisma.wallet.upsert({
    where: { userId },
    update: {},
    create: { userId },
    select: walletSelect()
  });
}

export async function listBanks() {
  return getBanks();
}

export async function listBankAccounts(userId) {
  return prisma.bankAccount.findMany({
    where: { userId },
    orderBy: [
      { isDefault: "desc" },
      { createdAt: "desc" }
    ]
  });
}

export async function createBankAccount(userId, payload) {
  const bank = await findBank(payload?.bankCode || payload?.bankBin);

  if (!payload?.accountNumber || !payload?.accountName) {
    throw new ApiError(400, "accountNumber and accountName are required");
  }

  const shouldSetDefault = Boolean(payload.isDefault);

  if (shouldSetDefault) {
    await unsetDefaultBankAccounts(userId);
  }

  return prisma.bankAccount.create({
    data: {
      userId,
      bankCode: bank.code,
      bankBin: bank.bin,
      bankName: bank.name,
      bankShortName: bank.shortName,
      accountNumber: String(payload.accountNumber).trim(),
      accountName: String(payload.accountName).trim().toUpperCase(),
      isDefault: shouldSetDefault
    }
  });
}

export async function updateBankAccount(userId, id, payload) {
  const existedAccount = await getOwnedBankAccount(userId, id);
  const data = {};

  if (payload?.bankCode !== undefined || payload?.bankBin !== undefined) {
    const bank = await findBank(payload.bankCode || payload.bankBin);
    data.bankCode = bank.code;
    data.bankBin = bank.bin;
    data.bankName = bank.name;
    data.bankShortName = bank.shortName;
  }

  if (payload?.accountNumber !== undefined) {
    const accountNumber = String(payload.accountNumber).trim();

    if (!accountNumber) {
      throw new ApiError(400, "accountNumber is required");
    }

    data.accountNumber = accountNumber;
  }

  if (payload?.accountName !== undefined) {
    const accountName = String(payload.accountName).trim();

    if (!accountName) {
      throw new ApiError(400, "accountName is required");
    }

    data.accountName = accountName.toUpperCase();
  }

  if (payload?.isDefault !== undefined) {
    data.isDefault = Boolean(payload.isDefault);

    if (data.isDefault) {
      await unsetDefaultBankAccounts(userId);
    }
  }

  if (Object.keys(data).length === 0) {
    return existedAccount;
  }

  return prisma.bankAccount.update({
    where: { id },
    data
  });
}

export async function deleteBankAccount(userId, id) {
  await getOwnedBankAccount(userId, id);

  await prisma.bankAccount.delete({
    where: { id }
  });
}

async function findBank(bankCodeOrBin) {
  if (!bankCodeOrBin) {
    throw new ApiError(400, "bankCode or bankBin is required");
  }

  const needle = String(bankCodeOrBin).trim().toLowerCase();
  const banks = await getBanks();
  const bank = banks.find((item) => {
    return item.code.toLowerCase() === needle || String(item.bin).toLowerCase() === needle;
  });

  if (!bank) {
    throw new ApiError(400, "Bank is not supported");
  }

  return bank;
}

async function getOwnedBankAccount(userId, id) {
  const account = await prisma.bankAccount.findFirst({
    where: {
      id,
      userId
    }
  });

  if (!account) {
    throw new ApiError(404, "Bank account not found");
  }

  return account;
}

async function unsetDefaultBankAccounts(userId) {
  await prisma.bankAccount.updateMany({
    where: { userId },
    data: { isDefault: false }
  });
}

function walletSelect() {
  return {
    id: true,
    userId: true,
    currentBalance: true,
    totalReceived: true,
    totalWithdrawn: true,
    createdAt: true,
    updatedAt: true
  };
}
