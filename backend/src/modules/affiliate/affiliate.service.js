import { ApiError } from "../../utils/apiError.js";
import * as shopeeService from "../shopee/shopee.service.js";

export async function createShopeeAffiliateLink(user, payload) {
  if (!payload?.originUrl) {
    throw new ApiError(400, "originUrl is required");
  }

  assertShopeeUrl(payload.originUrl);

  const result = await shopeeService.generateShortLink(user, {
    originUrl: payload.originUrl
  });

  return {
    provider: "SHOPEE",
    originUrl: result.originUrl,
    affiliateUrl: result.affiliateUrl,
    subIds: result.subIds,
    commission: result.commission
  };
}

function assertShopeeUrl(originUrl) {
  let url;

  try {
    url = new URL(originUrl);
  } catch (error) {
    throw new ApiError(400, "originUrl must be a valid URL");
  }

  const hostname = url.hostname.toLowerCase();
  const isShopeeUrl = hostname === "shopee.vn" || hostname.endsWith(".shopee.vn");

  if (!isShopeeUrl) {
    throw new ApiError(400, "originUrl must be a Shopee URL");
  }
}
