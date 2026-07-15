import { env } from "../../config/env.js";
import { ApiError } from "../../utils/apiError.js";

let bankCache = null;
let bankCacheExpiresAt = 0;

export async function getBanks() {
  if (bankCache && Date.now() < bankCacheExpiresAt) {
    return bankCache;
  }

  const response = await fetch(env.vietQrBanksEndpoint);

  if (!response.ok) {
    throw new ApiError(502, "Bank provider request failed");
  }

  const result = await response.json();
  const banks = (result.data || []).map((bank) => ({
    id: bank.id,
    name: bank.name,
    code: bank.code,
    bin: String(bank.bin),
    shortName: bank.shortName,
    logo: bank.logo,
    transferSupported: bank.transferSupported,
    lookupSupported: bank.lookupSupported
  }));

  bankCache = banks;
  bankCacheExpiresAt = Date.now() + 24 * 60 * 60 * 1000;

  return banks;
}
